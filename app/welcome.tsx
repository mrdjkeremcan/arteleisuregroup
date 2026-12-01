// Otel seçildikten hemen sonra açılan karşılama ekranı:
// profil oluştur  ya da  profil oluşturmadan devam et.
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logo, Txt } from '../src/components/ui';
import { useHotels } from '../src/data/source';
import { useApp } from '../src/state/AppContext';
import { C, F, R, S } from '../src/theme';

export default function Welcome() {
  const insets = useSafeAreaInsets();
  const { t, hotelId, setOnboarded } = useApp();
  const hotel = useHotels().find((h) => h.id === hotelId);

  const withoutProfile = () => {
    setOnboarded();
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.black }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top + S.xl, paddingHorizontal: S.xl,
        paddingBottom: insets.bottom + S.xl, gap: 18 }}>
        <Logo tone="white" height={44} />
        <View style={{ gap: 6, marginTop: 12 }}>
          {hotel ? <Text style={{ fontFamily: F.bold, fontSize: 13, letterSpacing: 1.4, color: C.yellow }}>{hotel.name}</Text> : null}
          <Txt v="hero" style={{ color: C.white }}>{t('welcome')}</Txt>
          <Txt v="body" style={{ color: C.greyOnDark }}>{t('howContinue')}</Txt>
        </View>

        <Choice
          icon="person-add"
          title={t('createProfile')}
          sub={t('createProfileSub')}
          primary
          onPress={() => router.replace('/register')}
        />
        <Choice
          icon="arrow-forward-circle"
          title={t('continueWithout')}
          sub={t('continueWithoutSub')}
          onPress={withoutProfile}
        />

        <View style={{ flex: 1 }} />
        <Pressable accessibilityRole="link" onPress={() => router.replace({ pathname: '/register', params: { role: 'animator' } })}
          style={{ alignSelf: 'center', minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}>
          <Text style={{ fontFamily: F.semi, fontSize: 14, color: C.white, textDecorationLine: 'underline', textAlign: 'center' }}>
            {t('animatorSignup')}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function Choice({ icon, title, sub, onPress, primary }: {
  icon: React.ComponentProps<typeof Ionicons>['name']; title: string; sub: string; onPress: () => void; primary?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => ({ flexDirection: 'row', gap: 14, alignItems: 'center', padding: 18, borderRadius: R.lg,
        backgroundColor: primary ? C.yellow : C.ink2, borderWidth: primary ? 0 : 1, borderColor: C.ink3,
        transform: [{ scale: pressed ? 0.98 : 1 }] })}>
      <View style={{ width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center',
        backgroundColor: primary ? C.black : C.ink3 }}>
        <Ionicons name={icon} size={24} color={primary ? C.yellow : C.white} />
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={{ fontFamily: F.display, fontSize: 18, color: primary ? C.black : C.white }}>{title}</Text>
        <Text style={{ fontFamily: F.body, fontSize: 13, lineHeight: 18, color: primary ? C.black : C.greyOnDark }}>{sub}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={primary ? C.black : C.white} />
    </Pressable>
  );
}
