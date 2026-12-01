import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState as RNAppState } from 'react-native';
import { atTime, isAfterCheckout } from '../data/dates';
import { deleteGuest, requestAnimator, saveDevice, saveGuest } from '../data/source';
import { AnimatorDraft, GuestProfile, LText } from '../data/types';
import { deviceLang, LANGS, Lang, StringKey, translate, tx } from '../i18n';
import { cancelReminder, ensurePermission, getPushToken, scheduleReminder, syncDailySummary } from '../notifications';

type Role = 'guest' | 'animator' | null;

type ReminderInfo = { title: LText; place?: LText; time: string; date: string };

type Persisted = {
  lang: Lang;
  hotelId: string | null;
  role: Role;
  guest: GuestProfile | null;
  animator: AnimatorDraft | null;
  /** "hotelId|YYYY-MM-DD|activityId" → planlanmış bildirim kimliği ('' = bildirim yok ama işaretli) */
  reminders: Record<string, string>;
  reminderInfo: Record<string, ReminderInfo>;
  liked: Record<string, boolean>;
  seenStories: Record<string, boolean>;
  notif: { activity: boolean; daily: boolean; announcements: boolean };
  /** Karşılama ekranında seçim yapıldı mı (profil oluştur / profilsiz devam) */
  onboarded: boolean;
};

const DEFAULTS: Persisted = {
  lang: 'en',
  hotelId: null,
  role: null,
  guest: null,
  animator: null,
  reminders: {},
  reminderInfo: {},
  liked: {},
  seenStories: {},
  notif: { activity: true, daily: true, announcements: true },
  onboarded: false,
};

const KEY = 'arte-state-v2';

/** Kayıtlı veri bozuksa ya da eski sürümdense güvenli varsayılanlara döner. */
function restore(raw: string | null): Persisted {
  const base: Persisted = { ...DEFAULTS, lang: deviceLang() };
  if (!raw) return base;
  try {
    const p = JSON.parse(raw) as Partial<Persisted>;
    const lang = LANGS.some((l) => l.code === p.lang) ? (p.lang as Lang) : base.lang;
    return {
      ...base,
      ...p,
      lang,
      notif: { ...DEFAULTS.notif, ...(p.notif ?? {}) },
      reminders: p.reminders ?? {},
      reminderInfo: p.reminderInfo ?? {},
      liked: p.liked ?? {},
      seenStories: p.seenStories ?? {},
    };
  } catch {
    return base;
  }
}

export type ReminderTarget = { id: string; title: LText; time: string; place?: LText };

type Ctx = Persisted & {
  ready: boolean;
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
  L: (v: LText | null | undefined) => string;
  setLang: (l: Lang) => void;
  setHotel: (id: string) => void;
  setOnboarded: () => void;
  isReminded: (date: string, activityId: string) => boolean;
  toggleReminder: (a: ReminderTarget, date: string) => Promise<void>;
  toggleLike: (postId: string) => boolean;
  markStorySeen: (id: string) => void;
  setNotif: (k: keyof Persisted['notif'], v: boolean) => Promise<void>;
  registerGuest: (g: GuestProfile) => Promise<void>;
  registerAnimator: (a: AnimatorDraft) => Promise<void>;
  clearProfile: () => Promise<void>;
};

const AppCtx = createContext<Ctx | null>(null);

function reminderBody(lang: Lang, place?: LText) {
  const p = tx(place, lang);
  return p ? translate(lang, 'notifReminderBody', { place: p }) : translate(lang, 'notifReminderBody', { place: '' }).replace(/\s*·\s*$/, '');
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<Persisted>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const pushToken = useRef<string | null>(null);
  const scheduledLang = useRef<Lang | null>(null);

  const t = useCallback((key: StringKey, vars?: Record<string, string | number>) => translate(s.lang, key, vars), [s.lang]);
  const L = useCallback((v: LText | null | undefined) => tx(v, s.lang), [s.lang]);

  // Çıkış tarihi geçmişse misafir profilini ve hatırlatmalarını sil.
  const expireIfNeeded = useCallback(async (state: Persisted): Promise<Persisted> => {
    if (state.guest && isAfterCheckout(state.guest.checkout)) {
      await Promise.all(Object.values(state.reminders).map((id) => cancelReminder(id)));
      deleteGuest().catch(() => undefined);
      return { ...state, guest: null, role: state.role === 'guest' ? null : state.role, reminders: {}, reminderInfo: {}, liked: {} };
    }
    return state;
  }, []);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(KEY).catch(() => null);
      const loaded = await expireIfNeeded(restore(raw)).catch(() => restore(null));
      scheduledLang.current = loaded.lang;
      setS(loaded);
      setReady(true);
    })();
  }, [expireIfNeeded]);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => undefined);
  }, [s, ready]);

  // Uygulama öne geldiğinde tekrar kontrol et (misafir uygulamayı günlerce açık bırakabilir).
  useEffect(() => {
    const sub = RNAppState.addEventListener('change', (st) => {
      if (st !== 'active') return;
      expireIfNeeded(s).then((next) => { if (next !== s) setS(next); }).catch(() => undefined);
    });
    return () => sub.remove();
  }, [s, expireIfNeeded]);

  // Günlük özet bildirimi seçili dilde.
  useEffect(() => {
    if (!ready || !s.hotelId) return;
    syncDailySummary(s.notif.daily, translate(s.lang, 'notifDailyTitle'), translate(s.lang, 'notifDailyBody')).catch(() => undefined);
  }, [ready, s.notif.daily, s.lang, s.hotelId]);

  // Dil değişince planlanmış hatırlatmaları yeni dilde yeniden kur.
  useEffect(() => {
    if (!ready || scheduledLang.current === s.lang) return;
    scheduledLang.current = s.lang;
    const lang = s.lang;
    const entries = Object.entries(s.reminders).filter(([, id]) => !!id);
    if (!entries.length) return;
    (async () => {
      const updated: Record<string, string> = {};
      for (const [k, id] of entries) {
        const info = s.reminderInfo[k];
        await cancelReminder(id);
        if (!info) continue;
        updated[k] = (await scheduleReminder(tx(info.title, lang), reminderBody(lang, info.place), atTime(info.date, info.time)).catch(() => null)) ?? '';
      }
      setS((p) => {
        const reminders = { ...p.reminders };
        for (const k of Object.keys(updated)) if (k in reminders) reminders[k] = updated[k];
        return { ...p, reminders };
      });
    })().catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, s.lang]);

  // Otel duyuruları için cihazı otelle eşleştir.
  useEffect(() => {
    if (!ready || !s.hotelId || !s.notif.announcements) return;
    (async () => {
      pushToken.current = pushToken.current ?? (await getPushToken());
      await saveDevice(s.hotelId, pushToken.current, s.lang);
    })().catch(() => undefined);
  }, [ready, s.hotelId, s.notif.announcements, s.lang]);

  const rKey = (date: string, id: string) => `${s.hotelId}|${date}|${id}`;

  const value: Ctx = {
    ...s,
    ready,
    t,
    L,
    setLang: (lang) => setS((p) => ({ ...p, lang })),
    setHotel: (hotelId) => setS((p) => ({ ...p, hotelId })),
    setOnboarded: () => setS((p) => (p.onboarded ? p : { ...p, onboarded: true })),
    isReminded: (date, id) => rKey(date, id) in s.reminders,
    toggleReminder: async (a, date) => {
      const k = rKey(date, a.id);
      if (k in s.reminders) {
        await cancelReminder(s.reminders[k]);
        setS((p) => {
          const reminders = { ...p.reminders };
          const reminderInfo = { ...p.reminderInfo };
          delete reminders[k];
          delete reminderInfo[k];
          return { ...p, reminders, reminderInfo };
        });
        return;
      }
      let id = '';
      if (s.notif.activity) {
        id = (await scheduleReminder(tx(a.title, s.lang), reminderBody(s.lang, a.place), atTime(date, a.time)).catch(() => null)) ?? '';
      }
      setS((p) => ({
        ...p,
        reminders: { ...p.reminders, [k]: id },
        reminderInfo: { ...p.reminderInfo, [k]: { title: a.title, place: a.place, time: a.time, date } },
      }));
    },
    toggleLike: (postId) => {
      const next = !s.liked[postId];
      setS((p) => ({ ...p, liked: { ...p.liked, [postId]: next } }));
      return next;
    },
    markStorySeen: (id) => setS((p) => (p.seenStories[id] ? p : { ...p, seenStories: { ...p.seenStories, [id]: true } })),
    setNotif: async (k, v) => {
      if (v) await ensurePermission().catch(() => false);
      setS((p) => ({ ...p, notif: { ...p.notif, [k]: v } }));
    },
    registerGuest: async (g) => {
      setS((p) => ({ ...p, role: 'guest', guest: g, onboarded: true }));
      if (s.hotelId) await saveGuest(s.hotelId, g, pushToken.current).catch(() => undefined);
    },
    registerAnimator: async (a) => {
      setS((p) => ({ ...p, role: 'animator', animator: a, onboarded: true }));
      if (s.hotelId) await requestAnimator(s.hotelId, a).catch(() => undefined);
    },
    clearProfile: async () => {
      await Promise.all(Object.values(s.reminders).map((id) => cancelReminder(id)));
      await deleteGuest().catch(() => undefined);
      setS((p) => ({ ...p, role: null, guest: null, animator: null, reminders: {}, reminderInfo: {} }));
    },
  };

  const memo = useMemo(() => value, [s, ready, t, L]); // eslint-disable-line react-hooks/exhaustive-deps
  return <AppCtx.Provider value={memo}>{children}</AppCtx.Provider>;
}

export function useApp(): Ctx {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp must be used inside AppProvider');
  return c;
}
