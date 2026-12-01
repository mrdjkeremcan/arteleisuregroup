import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HotelGrid } from '../src/components/blocks';
import { Button, IconButton, Logo, Txt } from '../src/components/ui';
import { useHotels } from '../src/data/source';
import { useApp } from '../src/state/AppContext';
import { C, S } from '../src/theme';

export default function Hotels() {
  const insets = useSafeAreaInsets();
  const { t, hotelId, setHotel, role, onboarded } = useApp();
  const { from } = useLocalSearchParams<{ from?: string }>();
  const firstTime = !role && !onboarded && from !== 'register';
  const hotels = useHotels();
  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <ScrollView contentContainerStyle={{ padding: S.xl, paddingTop: S.xl + 8, gap: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Logo tone="black" height={34} />
          <IconButton icon="close" label={t('close')} onPress={() => router.back()} />
        </View>
        <Txt v="h1">{t('whichHotel')}</Txt>
        <Txt v="small">{t('whichHotelSub')}</Txt>
        <HotelGrid hotels={hotels} selected={hotelId} onPick={(h) => setHotel(h.id)} />
      </ScrollView>
      <View style={{ padding: S.xl, paddingBottom: insets.bottom + S.lg, borderTopWidth: 1, borderTopColor: C.line }}>
        <Button title={t('done')} kind="dark" disabled={!hotelId}
          onPress={() => (firstTime ? router.replace('/welcome') : router.back())} />
      </View>
    </View>
  );
}
