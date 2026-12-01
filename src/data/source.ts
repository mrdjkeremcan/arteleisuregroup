// Tüm veriler buradan okunur. Firebase açıksa Firestore'a canlı (onSnapshot) bağlanır:
// yöneticinin panelde yaptığı değişiklik misafirin ekranına anında yansır.
import { useEffect, useState } from 'react';
import {
  collection, deleteDoc, doc, increment, limit, onSnapshot, orderBy, query, serverTimestamp,
  setDoc, Timestamp, updateDoc, where,
} from 'firebase/firestore';
import { db, ensureUid, firebaseEnabled } from './firebase';
import { demoAnnouncements, demoDay, demoPosts, demoStories, demoTeam, DEMO_HOTELS } from './demo';
import { Animator, AnimatorDraft, Announcement, DayProgram, GuestProfile, Hotel, Post, Story } from './types';

type Unsub = () => void;

function useLive<T>(initial: T, subscribe: ((set: (v: T) => void) => Unsub) | null, deps: unknown[]): T {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    setValue(initial);
    if (!subscribe) return;
    return subscribe(setValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return value;
}

// İnternet yoksa ya da izin reddedilirse sessizce son veriyle devam edilir.
const onError = () => undefined;

const ms = (v: unknown): number => (v instanceof Timestamp ? v.toMillis() : typeof v === 'number' ? v : 0);

export function useHotels(): Hotel[] {
  return useLive<Hotel[]>(
    firebaseEnabled ? [] : DEMO_HOTELS,
    db
      ? (set) => onSnapshot(query(collection(db!, 'hotels'), orderBy('order')), (snap) =>
          set(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Hotel, 'id'>) }))), onError)
      : null,
    [],
  );
}

const EMPTY_DAY: DayProgram = { morning: [], afternoon: [], show: null };

export function useDay(hotelId: string | null, key: string): DayProgram {
  return useLive<DayProgram>(
    !hotelId ? EMPTY_DAY : firebaseEnabled ? EMPTY_DAY : demoDay(hotelId, key),
    db && hotelId
      ? (set) => onSnapshot(doc(db!, 'hotels', hotelId, 'days', key), (snap) => {
          const d = snap.data() as Partial<DayProgram> | undefined;
          set({ morning: d?.morning ?? [], afternoon: d?.afternoon ?? [], show: d?.show ?? null });
        }, onError)
      : null,
    [hotelId, key],
  );
}

export function useStories(hotelId: string | null): Story[] {
  return useLive<Story[]>(
    firebaseEnabled || !hotelId ? [] : demoStories(),
    db && hotelId
      ? (set) => onSnapshot(
          query(collection(db!, 'hotels', hotelId, 'stories'), where('expiresAt', '>', Timestamp.now()), orderBy('expiresAt')),
          (snap) => set(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Story, 'id'>) }))), onError)
      : null,
    [hotelId],
  );
}

export function usePosts(hotelId: string | null): Post[] {
  return useLive<Post[]>(
    firebaseEnabled || !hotelId ? [] : demoPosts(),
    db && hotelId
      ? (set) => onSnapshot(
          query(collection(db!, 'hotels', hotelId, 'posts'), orderBy('createdAt', 'desc'), limit(40)),
          (snap) => set(snap.docs.map((d) => {
            const x = d.data();
            return { id: d.id, caption: x.caption ?? '', place: x.place, mediaUrl: x.mediaUrl, likes: x.likes ?? 0,
              createdAt: ms(x.createdAt), authorName: x.authorName, animatorId: x.animatorId };
          })), onError)
      : null,
    [hotelId],
  );
}

export function useTeam(hotelId: string | null): Animator[] {
  return useLive<Animator[]>(
    firebaseEnabled || !hotelId ? [] : demoTeam(hotelId),
    db && hotelId
      ? (set) => onSnapshot(
          query(collection(db!, 'hotels', hotelId, 'animators'), where('active', '==', true)),
          (snap) => set(snap.docs.map((d) => ({ id: d.id, hotelId, ...(d.data() as Omit<Animator, 'id' | 'hotelId'>) }))), onError)
      : null,
    [hotelId],
  );
}

export function useAnnouncements(hotelId: string | null): Announcement[] {
  return useLive<Announcement[]>(
    firebaseEnabled || !hotelId ? [] : demoAnnouncements(),
    db && hotelId
      ? (set) => onSnapshot(
          query(collection(db!, 'hotels', hotelId, 'announcements'), orderBy('createdAt', 'desc'), limit(20)),
          (snap) => set(snap.docs.map((d) => {
            const x = d.data();
            return { id: d.id, kind: x.kind ?? 'announcement', text: x.text ?? '', createdAt: ms(x.createdAt) };
          })), onError)
      : null,
    [hotelId],
  );
}

// ---- yazma işlemleri ----

export async function likePost(hotelId: string, postId: string, delta: 1 | -1) {
  if (!db) return;
  await updateDoc(doc(db, 'hotels', hotelId, 'posts', postId), { likes: increment(delta) });
}

/** Misafir kaydı. Çıkış tarihinden sonra sunucudaki görev bu kaydı siler (functions/src/index.ts). */
export async function saveGuest(hotelId: string, g: GuestProfile, pushToken: string | null) {
  const uid = await ensureUid();
  if (!db || !uid) return;
  const [y, m, d] = g.checkout.split('-').map(Number);
  await setDoc(doc(db, 'guests', uid), {
    hotelId, name: g.name, room: g.room, country: g.country,
    checkout: Timestamp.fromDate(new Date(y, m - 1, d, 23, 59)),
    pushToken: pushToken ?? null, updatedAt: serverTimestamp(),
  });
}

export async function deleteGuest() {
  const uid = await ensureUid();
  if (!db || !uid) return;
  await deleteDoc(doc(db, 'guests', uid));
}

/** Animatör kaydı otel yöneticisinin onayına düşer; onaylanınca ekipte görünür. */
export async function requestAnimator(hotelId: string, a: AnimatorDraft) {
  const uid = await ensureUid();
  if (!db || !uid) return;
  await setDoc(doc(db, 'animatorRequests', uid), {
    hotelId, name: a.name, staffCode: a.staffCode,
    specialties: a.specialties.split(',').map((s) => s.trim()).filter(Boolean),
    languages: a.languages.split(',').map((s) => s.trim()).filter(Boolean),
    bio: a.bio, consent: a.consent === true, consentAt: serverTimestamp(), createdAt: serverTimestamp(),
  });
}

/** Otel duyuruları için push token'ı otelle eşleştirir. */
export async function saveDevice(hotelId: string | null, pushToken: string | null, lang: string) {
  const uid = await ensureUid();
  if (!db || !uid || !pushToken) return;
  await setDoc(doc(db, 'devices', uid), { hotelId, pushToken, lang, updatedAt: serverTimestamp() }, { merge: true });
}
