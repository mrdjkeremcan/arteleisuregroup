import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';
import { ActivityRow, DayStrip, EmptyState, LunchBreak, ShowPoster } from '../../src/components/blocks';
import { Button, DarkHeader, Segmented, Txt } from '../../src/components/ui';
import { fromKey, todayKey } from '../../src/data/dates';
import { useDay, useHotels } from '../../src/data/source';
import { longDate } from '../../src/i18n';
import { useApp } from '../../src/state/AppContext';
import { C, F, S } from '../../src/theme';

type Tab = 'morning' | 'afternoon' | 'show';

const TABS: Tab[] = ['morning', 'afternoon', 'show'];
const asTab = (v: unknown): Tab | null => (TABS.includes(v as Tab) ? (v as Tab) : null);

function defaultTab(): Tab {
  const h = new Date().getHours();
  return h < 13 ? 'morning' : h < 18 ? 'afternoon' : 'show';
}

export default function Program() {
  const { t, lang, hotelId } = useApp();
  const params = useLocalSearchParams<{ tab?: Tab }>();
  const hotel = useHotels().find((h) => h.id === hotelId);
  const [date, setDate] = useState(todayKey());
  const [tab, setTab] = useState<Tab>(asTab(params.tab) ?? defaultTab());
  const day = useDay(hotelId, date);

  useEffect(() => {
    const p = asTab(params.tab);
    if (p) setTab(p);
  }, [params.tab]);

  if (!hotelId) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: S.xl, gap: 12 }}>
        <EmptyState icon="business-outline" text={t('whichHotelSub')} />
        <Button title={t('chooseHotel')} onPress={() => router.push('/hotels')} />
      </View>
    );
  }

  const list = tab === 'morning' ? day.morning : tab === 'afternoon' ? day.afternoon : [];
  const sorted = [...list].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <DarkHeader>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
          <View style={{ flex: 1, gap: 4 }}>
            <Txt v="h1" style={{ color: C.white }} numberOfLines={1}>{hotel?.name ?? ''}</Txt>
            <Text style={{ fontFamily: F.medium, fontSize: 13, color: C.yellow }}>{longDate(lang, fromKey(date))}</Text>
          </View>
          <Button title={t('change')} small kind="light" onPress={() => router.push('/hotels')}
            style={{ borderWidth: 1, borderColor: C.ink3 }} />
        </View>
        <View style={{ marginTop: 18 }}>
          <DayStrip selected={date} onSelect={setDate} />
        </View>
      </DarkHeader>

      <View style={{ paddingHorizontal: S.xl, paddingTop: S.lg, paddingBottom: S.sm }}>
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { key: 'morning', label: t('morning') },
            { key: 'afternoon', label: t('afternoon') },
            { key: 'show', label: t('show') },
          ]}
        />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: S.xl, paddingTop: S.sm, paddingBottom: 48 }}>
        {tab === 'show' ? (
          day.show ? <ShowPoster show={day.show} date={date} /> : <EmptyState icon="sparkles-outline" text={t('noShow')} />
        ) : sorted.length ? (
          <>
            {sorted.map((a, i) => <ActivityRow key={a.id} a={a} date={date} last={i === sorted.length - 1} />)}
            {tab === 'morning' ? <LunchBreak /> : null}
          </>
        ) : (
          <EmptyState icon="calendar-outline" text={t('noActivities')} />
        )}
        <Txt v="small" style={{ textAlign: 'center', marginTop: 14 }}>{t(Platform.OS === 'web' ? 'webReminderHint' : 'reminderHint')}</Txt>
      </ScrollView>
    </View>
  );
}
