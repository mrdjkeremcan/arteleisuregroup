import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import React from 'react';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { notify } from '../../src/alert';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, Button, Txt } from '../../src/components/ui';
import { fromKey } from '../../src/data/dates';
import { useHotels } from '../../src/data/source';
import { LANGS, longDate } from '../../src/i18n';
import { useApp } from '../../src/state/AppContext';
import { C, F, R, S } from '../../src/theme';

export default function Settings() {
  const insets = useSafeAreaInsets();
  const { t, lang, setLang, hotelId, role, guest, animator } = useApp();
  const hotel = useHotels().find((h) => h.id === hotelId);
  const name = role === 'guest' ? guest?.name : role === 'animator' ? animator?.name : null;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }}
      contentContainerStyle={{ paddingTop: insets.top + S.lg, paddingHorizontal: S.xl, paddingBottom: 48, gap: 22 }}>
      <Txt v="h1">{t('settingsTitle')}</Txt>

      <Pressable accessibilityRole="button" onPress={() => router.push(role ? '/profile' : '/register')}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: R.lg,
          backgroundColor: C.black, opacity: pressed ? 0.9 : 1 })}>
        {role === 'guest' ? (
          <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontFamily: F.bold, fontSize: 10, letterSpacing: 1, color: C.black }}>{t('roomShort')}</Text>
            <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontFamily: F.num, fontSize: 18, color: C.black }}>{guest?.room}</Text>
          </View>
        ) : <Avatar size={56} uri={animator?.photoUri} />}
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: F.bold, fontSize: 17, color: C.white }}>{name || t('createProfile')}</Text>
          <Text style={{ fontFamily: F.semi, fontSize: 13, color: C.yellow }}>{role ? t('viewProfile') : t('registerTitle')}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={C.white} />
      </Pressable>

      <Group title={t('stay')}>
        <Row label={t('hotel')} value={hotel?.name ?? t('notSelected')} action={t('change')} onPress={() => router.push('/hotels')} first />
        {role === 'guest' && guest ? (
          <>
            <Row label={t('room')} value={guest.room} />
            <Row label={t('checkout')} value={longDate(lang, fromKey(guest.checkout))} />
          </>
        ) : null}
      </Group>

      <View style={{ gap: 10 }}>
        <Txt v="label">{t('language')}</Txt>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {LANGS.map((l) => {
            const on = l.code === lang;
            return (
              <Pressable key={l.code} accessibilityRole="radio" accessibilityState={{ checked: on }} onPress={() => setLang(l.code)}
                style={{ width: '48%', flexGrow: 1, height: 50, borderRadius: R.md, borderWidth: on ? 2 : 1,
                  borderColor: on ? C.black : C.line, backgroundColor: on ? C.yellow : C.white,
                  flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                {on ? <Ionicons name="checkmark" size={16} color={C.black} /> : null}
                <Text style={{ fontFamily: F.semi, fontSize: 15, color: C.black }}>{l.name}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Group title={t('app')}>
        <Row label={t('notificationSettings')} chevron first onPress={() => router.navigate('/(tabs)/notifications')} />
        {hotel?.receptionPhone ? (
          <Row label={t('callReception')} chevron icon="call-outline" onPress={() => Linking.openURL(`tel:${hotel.receptionPhone}`).catch(() => undefined)} />
        ) : null}
        <Row label={t('privacy')} chevron onPress={() => notify(t('privacy'), t('autoDeleteNote'))} />
      </Group>

      {role ? null : <Button title={t('createProfile')} kind="outline" icon="person-add-outline" onPress={() => router.push('/register')} />}

      <Txt v="small" style={{ textAlign: 'center' }}>ARTE LEISURE GROUP · {t('version', { v: Constants.expoConfig?.version ?? '1.0.0' })}</Txt>
    </ScrollView>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 10 }}>
      <Txt v="label">{title}</Txt>
      <View style={{ borderRadius: R.lg, borderWidth: 1, borderColor: C.line, overflow: 'hidden' }}>{children}</View>
    </View>
  );
}

function Row({ label, value, action, onPress, chevron, first, icon }: {
  label: string; value?: string; action?: string; onPress?: () => void; chevron?: boolean; first?: boolean;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
}) {
  return (
    <Pressable disabled={!onPress} onPress={onPress} accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => ({ minHeight: 56, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12,
        borderTopWidth: first ? 0 : 1, borderTopColor: C.line, backgroundColor: pressed ? C.muted : C.white })}>
      {icon ? <Ionicons name={icon} size={18} color={C.black} /> : null}
      <View style={{ flex: 1, gap: 2 }}>
        <Txt v={value ? 'small' : 'body'}>{label}</Txt>
        {value ? <Txt v="bodyStrong">{value}</Txt> : null}
      </View>
      {action ? (
        <View style={{ paddingHorizontal: 14, height: 36, borderRadius: 18, borderWidth: 1, borderColor: C.line, justifyContent: 'center' }}>
          <Text style={{ fontFamily: F.bold, fontSize: 13, color: C.black }}>{action}</Text>
        </View>
      ) : null}
      {chevron ? <Ionicons name="chevron-forward" size={18} color={C.grey} /> : null}
    </Pressable>
  );
}
