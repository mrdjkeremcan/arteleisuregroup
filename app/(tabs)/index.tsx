import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { HotelGrid, StoriesRow, TeamRow } from '../../src/components/blocks';
import { Button, Card, DarkHeader, IconButton, Media, SectionHeader, Txt, Logo } from '../../src/components/ui';
import { atTime, todayKey } from '../../src/data/dates';
import { useAnnouncements, useDay, useHotels, useStories, useTeam } from '../../src/data/source';
import { Activity } from '../../src/data/types';
import { useApp } from '../../src/state/AppContext';
import { C, F, R, S } from '../../src/theme';

export default function Home() {
  const { t, L, hotelId, setHotel, role, onboarded } = useApp();
  const hotels = useHotels();
  const hotel = hotels.find((h) => h.id === hotelId) ?? null;
  const key = todayKey();
  const day = useDay(hotelId, key);
  const stories = useStories(hotelId);
  const team = useTeam(hotelId);
  const news = useAnnouncements(hotelId).filter((n) => n.kind === 'announcement');

  const next: Activity | null = useMemo(() => {
    const now = Date.now();
    const all = [...day.morning, ...day.afternoon].sort((a, b) => a.time.localeCompare(b.time));
    return all.find((a) => atTime(key, a.time).getTime() > now) ?? null;
  }, [day, key]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }} contentContainerStyle={{ paddingBottom: 48 }}>
      <DarkHeader style={{ paddingBottom: hotel ? 76 : 32 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Logo tone="white" height={40} />
          <IconButton icon="person" dark label={t('myProfile')} onPress={() => router.push(role ? '/profile' : '/register')}
            style={{ borderWidth: 2, borderColor: C.yellow }} />
        </View>
        <Txt v="hero" style={{ color: C.white, marginTop: 26 }}>{t('welcome')}</Txt>
        <Txt v="small" style={{ color: C.greyOnDark, marginTop: 6, maxWidth: 320 }}>{t('welcomeSub')}</Txt>
      </DarkHeader>

      <View style={{ paddingHorizontal: S.xl, marginTop: hotel ? -56 : S.xl }}>
        {hotel ? (
          <Card>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ flex: 1, gap: 2 }}>
                <Txt v="label">{t('yourHotel')}</Txt>
                <Txt v="h2">{hotel.name}</Txt>
                {L(hotel.location) ? <Txt v="small">{L(hotel.location)}</Txt> : null}
              </View>
              <Button title={t('change')} kind="outline" small onPress={() => router.push('/hotels')} />
            </View>
            <View style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: R.md, backgroundColor: C.yellowSoft }}>
              {next ? (
                <>
                  <View style={{ width: 62 }}>
                    <Text style={{ fontFamily: F.num, fontSize: 20, color: C.black }}>{next.time}</Text>
                    <Text style={{ fontFamily: F.bold, fontSize: 11, letterSpacing: 1.2, color: C.black }}>{t('upNext')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Txt v="bodyStrong">{L(next.title)}</Txt>
                    <Txt v="small" style={{ color: C.black }}>{[next.animatorName, L(next.place)].filter(Boolean).join(' · ')}</Txt>
                  </View>
                </>
              ) : (
                <Txt v="small" style={{ color: C.black, flex: 1 }}>{t('noMoreToday')}</Txt>
              )}
            </View>
            <Button title={t('seeTodayProgram')} kind="dark" icon="calendar-outline" style={{ marginTop: 12 }}
              onPress={() => router.navigate('/(tabs)/program')} />
          </Card>
        ) : (
          <Card>
            <Txt v="h2">{t('whichHotel')}</Txt>
            <Txt v="small" style={{ marginTop: 4, marginBottom: 14 }}>{t('whichHotelSub')}</Txt>
            <HotelGrid hotels={hotels} onPick={(h) => { setHotel(h.id); if (!role && !onboarded) router.push('/welcome'); }} />
          </Card>
        )}
      </View>

      {hotel && stories.length ? (
        <View style={{ marginTop: 26, gap: 10 }}>
          <SectionHeader title={t('stories')} />
          <StoriesRow stories={stories} />
        </View>
      ) : null}

      {hotel && day.show ? (
        <View style={{ marginTop: 26, gap: 10 }}>
          <SectionHeader title={t('tonight')} />
          <Pressable accessibilityRole="button" onPress={() => router.navigate({ pathname: '/(tabs)/program', params: { tab: 'show' } })}
            style={{ marginHorizontal: S.xl, flexDirection: 'row', gap: 14, alignItems: 'center', padding: 10, borderRadius: R.lg, backgroundColor: C.black }}>
            <Media uri={day.show.posterUrl} dark icon="sparkles-outline" style={{ width: 88, height: 110, borderRadius: 12 }} />
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ fontFamily: F.bold, fontSize: 12, letterSpacing: 1.4, color: C.yellow }}>{day.show.time}</Text>
              <Text style={{ fontFamily: F.display, fontSize: 19, color: C.white }}>{L(day.show.title)}</Text>
              <Text style={{ fontFamily: F.body, fontSize: 13, color: C.greyOnDark }}>{L(day.show.place)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={C.yellow} style={{ marginRight: 6 }} />
          </Pressable>
        </View>
      ) : null}

      {hotel && team.length ? (
        <View style={{ marginTop: 22, gap: 10 }}>
          <SectionHeader title={t('team')} action={t('seeAll')} onAction={() => router.push('/team')} />
          <TeamRow team={team} />
        </View>
      ) : null}

      {hotel && news[0] ? (
        <View style={{ marginTop: 22, gap: 10, paddingHorizontal: S.xl }}>
          <Txt v="label">{t('latestAnnouncement')}</Txt>
          <View style={{ flexDirection: 'row', gap: 12, padding: 14, borderRadius: R.md, borderWidth: 1, borderColor: C.line }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: C.yellow, marginTop: 5 }} />
            <Txt v="body" style={{ flex: 1 }}>{L(news[0].text)}</Txt>
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
}
