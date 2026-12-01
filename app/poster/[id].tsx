import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton, Media } from '../../src/components/ui';
import { useApp } from '../../src/state/AppContext';
import { C, F } from '../../src/theme';

export default function PosterViewer() {
  const insets = useSafeAreaInsets();
  const { title, uri } = useLocalSearchParams<{ id: string; title?: string; uri?: string }>();
  const { t } = useApp();
  return (
    <View style={{ flex: 1, backgroundColor: '#000', paddingTop: insets.top + 8, paddingBottom: insets.bottom + 20 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 20, paddingRight: 12 }}>
        <Text style={{ flex: 1, fontFamily: F.display, fontSize: 19, color: C.white }} numberOfLines={1}>{title}</Text>
        <IconButton icon="close" dark label={t('close')} onPress={() => router.back()} />
      </View>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <Media uri={uri || undefined} dark icon="sparkles-outline" label={uri ? undefined : title}
          style={{ width: '100%', aspectRatio: 4 / 5, borderRadius: 18 }} />
      </View>
    </View>
  );
}
