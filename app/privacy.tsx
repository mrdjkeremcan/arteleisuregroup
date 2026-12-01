// Gizlilik Politikası ve KVKK Aydınlatma Metni.
// Uygulamada Ayarlar › Gizlilik ve KVKK; web'de /privacy adresi (mağazalar için gizlilik politikası bağlantısı).
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Linking, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton, Txt } from '../src/components/ui';
import { fromKey } from '../src/data/dates';
import { longDate } from '../src/i18n';
import { COMPANY, isFilled, privacyDoc } from '../src/legal';
import { useApp } from '../src/state/AppContext';
import { C, F, R, S } from '../src/theme';

export default function Privacy() {
  const insets = useSafeAreaInsets();
  const { t, lang, role } = useApp();
  const doc = privacyDoc(lang);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }}
      contentContainerStyle={{ paddingTop: insets.top + S.md, paddingHorizontal: S.xl, paddingBottom: insets.bottom + 48, gap: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginLeft: -8 }}>
        <IconButton icon="chevron-back" label={t('back')}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
      </View>

      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
        <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="shield-checkmark" size={24} color={C.black} />
        </View>
        <Txt v="small" style={{ flex: 1 }}>{doc.updatedLabel}: {longDate(lang, fromKey(COMPANY.updated))}</Txt>
      </View>
      <Txt v="h1" accessibilityRole="header">{doc.title}</Txt>
      <Txt v="body" style={{ color: C.grey }}>{doc.intro}</Txt>

      {doc.blocks.map((b) => (
        <View key={b.h} style={{ gap: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: C.line }}>
          <Txt v="h3" accessibilityRole="header">{b.h}</Txt>
          {b.p?.map((p, i) => <Txt key={i} v="body">{p}</Txt>)}
          {b.list?.map((li, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: C.yellow, marginTop: 8 }} />
              <Txt v="body" style={{ flex: 1 }}>{li}</Txt>
            </View>
          ))}
        </View>
      ))}

      <View style={{ gap: 10, padding: 16, borderRadius: R.lg, backgroundColor: C.black, marginTop: 8 }}>
        <Text style={{ fontFamily: F.bold, fontSize: 15, color: C.white }}>{doc.blocks[0]?.h.replace(/^\d+\.\s*/, '')}</Text>
        <Text style={{ fontFamily: F.body, fontSize: 14, lineHeight: 20, color: C.greyOnDark }}>{COMPANY.name}{'\n'}{COMPANY.email}</Text>
        {isFilled(COMPANY.email) ? (
          <Button title={doc.applyLabel} icon="mail-outline"
            onPress={() => Linking.openURL(`mailto:${COMPANY.email}?subject=${encodeURIComponent('KVKK / GDPR')}`).catch(() => undefined)} />
        ) : null}
        {role ? <Button title={t('deleteNow')} kind="light" icon="trash-outline" style={{ borderWidth: 1, borderColor: C.ink3 }}
          onPress={() => router.push('/profile')} /> : null}
      </View>

      <Txt v="small">{doc.footer}</Txt>
    </ScrollView>
  );
}
