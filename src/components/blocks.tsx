import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { addDays, dateKey } from '../data/dates';
import { Activity, Animator, Hotel, Show, Story } from '../data/types';
import { tx, weekdayShort } from '../i18n';
import { useApp } from '../state/AppContext';
import { C, F, R, S } from '../theme';
import { Avatar, BellButton, Media, Txt } from './ui';

// ---------- Gün şeridi ----------
export function DayStrip({ selected, onSelect }: { selected: string; onSelect: (key: string) => void }) {
  const { lang, t } = useApp();
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i));
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {days.map((d, i) => {
        const key = dateKey(d);
        const on = key === selected;
        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => onSelect(key)}
            style={{ flex: 1, height: 60, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 2,
              backgroundColor: on ? C.yellow : C.ink2 }}
          >
            <Text numberOfLines={1} adjustsFontSizeToFit
              style={{ fontFamily: F.semi, fontSize: 11, color: on ? C.black : C.greyOnDark }}>
              {i === 0 ? t('today') : weekdayShort(lang, d)}
            </Text>
            <Text style={{ fontFamily: F.num, fontSize: 18, color: on ? C.black : C.white }}>{d.getDate()}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// ---------- Aktivite kartı (zaman çizelgesi) ----------
export function ActivityRow({ a, date, last }: { a: Activity; date: string; last?: boolean }) {
  const { isReminded, toggleReminder, t, L } = useApp();
  const on = isReminded(date, a.id);
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <View style={{ width: 52, alignItems: 'flex-start', paddingTop: 14 }}>
        <Txt v="time">{a.time}</Txt>
      </View>
      <View style={{ width: 14, alignItems: 'center' }}>
        <View style={{ width: 12, height: 12, borderRadius: 6, marginTop: 19, backgroundColor: on ? C.yellow : C.white,
          borderWidth: 2, borderColor: C.black }} />
        {!last ? <View style={{ flex: 1, width: 2, backgroundColor: C.line, marginTop: 4 }} /> : null}
      </View>
      <View style={{ flex: 1, marginBottom: 10, padding: 14, borderRadius: R.lg, borderWidth: 1,
        borderColor: on ? C.yellow : C.line, backgroundColor: on ? C.yellowSoft : C.white, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <Txt v="h3">{L(a.title)}</Txt>
          {a.animatorName ? (
            <Pressable
              accessibilityRole="link"
              onPress={() => a.animatorId && router.push(`/animator/${a.animatorId}`)}
              hitSlop={8}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start' }}
            >
              <Ionicons name="person-circle-outline" size={16} color={C.black} />
              <Text style={{ fontFamily: F.medium, fontSize: 13, color: C.black, textDecorationLine: 'underline' }}>{a.animatorName}</Text>
            </Pressable>
          ) : null}
          {L(a.place) ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="location-outline" size={15} color={C.grey} />
              <Txt v="small">{L(a.place)}</Txt>
            </View>
          ) : null}
          {L(a.info) ? (
            <View style={{ alignSelf: 'flex-start', backgroundColor: C.yellow, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, marginTop: 2 }}>
              <Text style={{ fontFamily: F.semi, fontSize: 12, color: C.black }}>{L(a.info)}</Text>
            </View>
          ) : null}
        </View>
        <BellButton on={on} label={on ? t('reminderOn') : t('reminderOff')} onPress={() => toggleReminder(a, date)} />
      </View>
    </View>
  );
}

export function LunchBreak() {
  const { t } = useApp();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 8, paddingVertical: 12, paddingHorizontal: 16,
      borderRadius: R.md, backgroundColor: C.black }}>
      <Ionicons name="restaurant-outline" size={18} color={C.yellow} />
      <Text style={{ fontFamily: F.bold, fontSize: 14, color: C.white }}>{t('lunchBreak')}</Text>
    </View>
  );
}

// ---------- Şov afişi ----------
export function ShowPoster({ show, date }: { show: Show; date: string }) {
  const { isReminded, toggleReminder, t, L } = useApp();
  const on = isReminded(date, show.id);
  const title = L(show.title);
  return (
    <View style={{ borderRadius: 24, overflow: 'hidden', backgroundColor: C.black }}>
      <Pressable accessibilityRole="imagebutton" accessibilityLabel={t('openPoster')}
        onPress={() => router.push({ pathname: '/poster/[id]', params: { id: show.id, title, uri: show.posterUrl ?? '' } })}>
        <Media uri={show.posterUrl} dark icon="sparkles-outline" label={show.posterUrl ? undefined : title}
          style={{ width: '100%', aspectRatio: 4 / 5 }} />
      </Pressable>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 18 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ fontFamily: F.bold, fontSize: 12, letterSpacing: 1.4, color: C.yellow }}>{show.time}</Text>
          <Text style={{ fontFamily: F.display, fontSize: 22, color: C.white }}>{title}</Text>
          <Text style={{ fontFamily: F.body, fontSize: 13, color: C.greyOnDark }}>{L(show.place)}</Text>
        </View>
        <BellButton on={on} label={on ? t('reminderOn') : t('reminderOff')}
          onPress={() => toggleReminder({ id: show.id, title: show.title, time: show.time, place: show.place }, date)} />
      </View>
    </View>
  );
}

// ---------- Hikâyeler ----------
export function StoriesRow({ stories }: { stories: Story[] }) {
  const { seenStories, L } = useApp();
  if (!stories.length) return null;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 14, paddingHorizontal: S.xl }}>
      {stories.map((s, i) => (
        <Pressable key={s.id} accessibilityRole="button" accessibilityLabel={L(s.label)}
          onPress={() => router.push({ pathname: '/story/[id]', params: { id: String(i) } })}
          style={{ width: 72, alignItems: 'center', gap: 6 }}>
          <View style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 3, padding: 3,
            borderColor: seenStories[s.id] ? C.line : C.yellow }}>
            <Media uri={s.mediaUrl} style={{ flex: 1, borderRadius: 30 }} icon="sunny-outline" />
          </View>
          <Text numberOfLines={1} style={{ fontFamily: F.medium, fontSize: 12, color: C.black }}>{L(s.label)}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

// ---------- Otel seçimi ----------
export function HotelGrid({ hotels, onPick, selected }: { hotels: Hotel[]; onPick: (h: Hotel) => void; selected?: string | null }) {
  const { lang } = useApp();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {hotels.map((h) => {
        const on = h.id === selected;
        return (
          <Pressable key={h.id} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => onPick(h)}
            style={({ pressed }) => ({ width: '48%', flexGrow: 1, minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 10,
              padding: 10, borderRadius: R.md, borderWidth: on ? 2 : 1, borderColor: on ? C.black : C.line,
              backgroundColor: on ? C.yellowSoft : C.white, opacity: pressed ? 0.85 : 1 })}>
            <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: on ? C.yellow : C.black, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: F.num, fontSize: 13, color: on ? C.black : C.white }}>{String(h.order).padStart(2, '0')}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text numberOfLines={2} style={{ fontFamily: F.semi, fontSize: 14, color: C.black }}>{h.name}</Text>
              {tx(h.location, lang) ? <Text numberOfLines={1} style={{ fontFamily: F.body, fontSize: 12, color: C.grey }}>{tx(h.location, lang)}</Text> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

// ---------- Ekip ----------
export function TeamRow({ team }: { team: Animator[] }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 14, paddingHorizontal: S.xl }}>
      {team.map((m) => (
        <Pressable key={m.id} accessibilityRole="button" onPress={() => router.push(`/animator/${m.id}`)}
          style={{ width: 76, alignItems: 'center', gap: 6 }}>
          <Avatar uri={m.photoUrl} size={66} />
          <Text numberOfLines={2} style={{ fontFamily: F.semi, fontSize: 12, color: C.black, textAlign: 'center' }}>{m.name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

export function EmptyState({ icon, text }: { icon: React.ComponentProps<typeof Ionicons>['name']; text: string }) {
  return (
    <View style={{ alignItems: 'center', gap: 10, paddingVertical: 36 }}>
      <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.yellowSoft, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={26} color={C.black} />
      </View>
      <Txt v="small" style={{ textAlign: 'center', maxWidth: 260 }}>{text}</Txt>
    </View>
  );
}
