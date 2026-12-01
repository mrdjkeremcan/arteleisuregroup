import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { EmptyState } from '../src/components/blocks';
import { Avatar, DarkHeader, IconButton, Txt } from '../src/components/ui';
import { useHotels, useTeam } from '../src/data/source';
import { useApp } from '../src/state/AppContext';
import { C, F, R, S, shadow } from '../src/theme';

export default function Team() {
  const { t, L, hotelId } = useApp();
  const hotel = useHotels().find((h) => h.id === hotelId);
  const team = useTeam(hotelId);
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }} contentContainerStyle={{ paddingBottom: 48, gap: 18 }}>
      <DarkHeader style={{ gap: 6 }}>
        <IconButton icon="chevron-back" dark label={t('back')} onPress={() => router.back()} style={{ marginBottom: 10 }} />
        <Text style={{ fontFamily: F.bold, fontSize: 12, letterSpacing: 1.6, color: C.yellow }}>{hotel?.name ?? ''}</Text>
        <Txt v="h1" style={{ color: C.white }}>{t('teamTitle')}</Txt>
        <Txt v="small" style={{ color: C.greyOnDark }}>{t('teamSub')}</Txt>
      </DarkHeader>
      {team.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: S.xl }}>
          {team.map((m) => (
            <Pressable key={m.id} accessibilityRole="button" onPress={() => router.push(`/animator/${m.id}`)}
              style={({ pressed }) => ({ width: '47%', flexGrow: 1, alignItems: 'center', gap: 8, paddingVertical: 18, paddingHorizontal: 10,
                borderRadius: R.lg, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, opacity: pressed ? 0.9 : 1, ...shadow, shadowOpacity: 0.04 })}>
              <Avatar uri={m.photoUrl} size={76} />
              <Txt v="h3" style={{ textAlign: 'center' }}>{m.name}</Txt>
              <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, backgroundColor: C.yellowSoft }}>
                <Text style={{ fontFamily: F.semi, fontSize: 12, color: C.black }}>{L(m.role)}</Text>
              </View>
              <Txt v="small">{m.languages.join(' · ')}</Txt>
            </Pressable>
          ))}
        </View>
      ) : <EmptyState icon="people-outline" text={t('teamSub')} />}
    </ScrollView>
  );
}
