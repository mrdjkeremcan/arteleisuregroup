import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '../../src/components/blocks';
import { Avatar, Chip, IconButton, Media, Txt } from '../../src/components/ui';
import { todayKey } from '../../src/data/dates';
import { useDay, useHotels, usePosts, useTeam } from '../../src/data/source';
import { useApp } from '../../src/state/AppContext';
import { C, R, S } from '../../src/theme';

export default function AnimatorProfile() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, L, hotelId } = useApp();
  const hotel = useHotels().find((h) => h.id === hotelId);
  const a = useTeam(hotelId).find((m) => m.id === id);
  const day = useDay(hotelId, todayKey());
  const posts = usePosts(hotelId).filter((p) => p.animatorId === id);
  const leading = [...day.morning, ...day.afternoon].filter((x) => x.animatorId === id).sort((x, y) => x.time.localeCompare(y.time));

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }}
      contentContainerStyle={{ paddingTop: insets.top + S.md, paddingBottom: 48, gap: 20 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: S.md }}>
        <IconButton icon="chevron-back" label={t('back')} onPress={() => router.back()} />
        <Txt v="h3">{t('animatorProfile')}</Txt>
      </View>
      {!a ? <EmptyState icon="person-outline" text={t('teamSub')} /> : (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: S.xl }}>
            <Avatar uri={a.photoUrl} size={92} />
            <View style={{ flex: 1, gap: 4 }}>
              <Txt v="h2">{a.name}</Txt>
              <Txt v="small">{L(a.role)}{hotel ? ` · ${hotel.name}` : ''}</Txt>
            </View>
          </View>
          {L(a.bio) ? <Txt v="body" style={{ paddingHorizontal: S.xl }}>{L(a.bio)}</Txt> : null}

          <View style={{ paddingHorizontal: S.xl, gap: 8 }}>
            <Txt v="label">{t('specialtiesTitle')}</Txt>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {a.specialties.map((x, i) => <Chip key={i} label={L(x)} tone="dark" />)}
            </View>
            <Txt v="label" style={{ marginTop: 8 }}>{t('languagesTitle')}</Txt>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {a.languages.map((x) => <Chip key={x} label={x} />)}
            </View>
          </View>

          {leading.length ? (
            <View style={{ paddingHorizontal: S.xl, gap: 8 }}>
              <Txt v="label">{t('todayActivities')}</Txt>
              {leading.map((x) => (
                <View key={x.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: R.md, borderWidth: 1, borderColor: C.line }}>
                  <Txt v="time" style={{ width: 56 }}>{x.time}</Txt>
                  <Txt v="bodyStrong" style={{ flex: 1 }}>{L(x.title)}</Txt>
                  {L(x.place) ? <Txt v="small">{L(x.place)}</Txt> : null}
                </View>
              ))}
            </View>
          ) : null}

          <View style={{ paddingHorizontal: S.xl, gap: 8 }}>
            <Txt v="label">{t('posts')}</Txt>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
              {(posts.length ? posts : Array.from({ length: 6 }, (_, i) => ({ id: `ph${i}`, mediaUrl: undefined }))).map((p, i) => (
                <Media key={p.id} uri={p.mediaUrl} style={{ width: '32.5%', aspectRatio: 1, borderRadius: 6 }}
                  icon={i % 2 ? 'image-outline' : 'sunny-outline'} />
              ))}
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
}
