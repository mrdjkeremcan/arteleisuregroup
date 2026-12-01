import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform, ScrollView, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '../../src/components/blocks';
import { Notice, Txt } from '../../src/components/ui';
import { todayKey } from '../../src/data/dates';
import { useAnnouncements, useHotels } from '../../src/data/source';
import { StringKey, timeAgo } from '../../src/i18n';
import { useApp } from '../../src/state/AppContext';
import { C, R, S } from '../../src/theme';

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const { t, L, lang, hotelId, notif, setNotif, reminderInfo } = useApp();
  const hotel = useHotels().find((h) => h.id === hotelId);
  const items = useAnnouncements(hotelId);
  const today = todayKey();
  const upcoming = Object.values(reminderInfo).filter((r) => r.date >= today).length;

  const rows: { k: keyof typeof notif; title: StringKey; sub: StringKey }[] = [
    { k: 'activity', title: 'activityReminders', sub: 'activityRemindersSub' },
    { k: 'daily', title: 'dailySummary', sub: 'dailySummarySub' },
    { k: 'announcements', title: 'hotelAnnouncements', sub: 'hotelAnnouncementsSub' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }}
      contentContainerStyle={{ paddingTop: insets.top + S.lg, paddingHorizontal: S.xl, paddingBottom: 48, gap: 18 }}>
      <View style={{ gap: 2 }}>
        <Txt v="label">{hotel?.name ?? ''}</Txt>
        <Txt v="h1">{t('notifTitle')}</Txt>
      </View>

      {Platform.OS === 'web' ? <Notice icon="phone-portrait-outline" text={t('webNotifNote')} /> : null}

      <View style={{ borderRadius: R.lg, borderWidth: 1, borderColor: C.line, overflow: 'hidden' }}>
        {rows.map((r, i) => (
          <View key={r.k} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16,
            borderTopWidth: i ? 1 : 0, borderTopColor: C.line }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Txt v="bodyStrong">{t(r.title)}</Txt>
              <Txt v="small">{t(r.sub)}</Txt>
            </View>
            <Switch
              accessibilityLabel={t(r.title)}
              value={notif[r.k]}
              onValueChange={(v) => setNotif(r.k, v)}
              trackColor={{ false: '#CFCFCF', true: C.yellow }}
              thumbColor={C.white}
              ios_backgroundColor="#CFCFCF"
            />
          </View>
        ))}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: R.md, backgroundColor: C.black }}>
        <Ionicons name="notifications" size={18} color={C.yellow} />
        <Txt v="bodyStrong" style={{ color: C.white }}>{t('remindersCount', { n: upcoming })}</Txt>
      </View>

      <View style={{ gap: 10 }}>
        <Txt v="label">{t('recent')}</Txt>
        {items.length ? items.map((n) => (
          <View key={n.id} style={{ flexDirection: 'row', gap: 12, padding: 14, borderRadius: R.md, borderWidth: 1, borderColor: C.line }}>
            <View style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center',
              backgroundColor: n.kind === 'announcement' ? C.yellow : C.muted }}>
              <Ionicons name={n.kind === 'announcement' ? 'megaphone-outline' : n.kind === 'daily' ? 'calendar-outline' : 'alarm-outline'}
                size={18} color={C.black} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Txt v="body">{L(n.text)}</Txt>
              <Txt v="small">{timeAgo(n.createdAt, lang)}</Txt>
            </View>
          </View>
        )) : <EmptyState icon="notifications-outline" text={t('noAnnouncements')} />}
      </View>
    </ScrollView>
  );
}
