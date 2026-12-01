// Web sitesi düzeni — ağırlık mobilde:
//  • Telefonda (iOS/Android uygulaması ve mobil tarayıcı): tam ekran, hiçbir değişiklik yok.
//  • Tablet / bilgisayar tarayıcısında: uygulama ortada telefon genişliğinde bir sütunda açılır,
//    geniş ekranda solda markalı bir tanıtım alanı görünür.
import React from 'react';
import { Platform, Text, useWindowDimensions, View } from 'react-native';
import { useApp } from '../state/AppContext';
import { Logo } from './ui';
import { C, F, shadow } from '../theme';

const COLUMN = 460;

export function ResponsiveFrame({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const wide = Platform.OS === 'web' && width >= 720;
  if (!wide) return <View style={{ flex: 1 }}>{children}</View>;

  const showIntro = width >= 1100;
  const padV = height >= 760 ? 24 : 0;
  return (
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'stretch', justifyContent: 'center', gap: 72,
      backgroundColor: C.black, paddingVertical: padV, paddingHorizontal: 24 }}>
      {showIntro ? <Intro /> : null}
      <View style={{ width: COLUMN, maxWidth: '100%', backgroundColor: C.white, overflow: 'hidden',
        borderRadius: padV ? 28 : 0, ...shadow, shadowOpacity: 0.35, shadowRadius: 40 }}>
        {children}
      </View>
    </View>
  );
}

function Intro() {
  const { t } = useApp();
  return (
    <View style={{ width: 380, justifyContent: 'center', gap: 18 }}>
      <Logo tone="white" height={120} />
      <View style={{ height: 4, width: 56, borderRadius: 2, backgroundColor: C.yellow, marginVertical: 8 }} />
      <Text style={{ fontFamily: F.display, fontSize: 44, lineHeight: 50, color: C.white, letterSpacing: -1 }}>{t('welcome')}</Text>
      <Text style={{ fontFamily: F.body, fontSize: 17, lineHeight: 26, color: C.greyOnDark }}>{t('welcomeSub')}</Text>
    </View>
  );
}
