import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, TextInputProps, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { notify } from '../src/alert';
import { Button, IconButton, Notice, Segmented, Txt } from '../src/components/ui';
import { addDays, dateKey, fromKey } from '../src/data/dates';
import { useHotels } from '../src/data/source';
import { longDate, weekdayShort } from '../src/i18n';
import { useApp } from '../src/state/AppContext';
import { C, F, R, S } from '../src/theme';

type Role = 'guest' | 'animator';

export default function Register() {
  const insets = useSafeAreaInsets();
  const { edit, role: roleParam } = useLocalSearchParams<{ edit?: string; role?: string }>();
  const app = useApp();
  const { t, lang, hotelId } = app;
  const hotel = useHotels().find((h) => h.id === hotelId);
  const [role, setRole] = useState<Role>(app.role ?? (roleParam === 'animator' ? 'animator' : 'guest'));

  // misafir
  const [name, setName] = useState(app.guest?.name ?? app.animator?.name ?? '');
  const [room, setRoom] = useState(app.guest?.room ?? '');
  const [country, setCountry] = useState(app.guest?.country ?? '');
  const [checkout, setCheckout] = useState(app.guest?.checkout ?? dateKey(addDays(new Date(), 7)));
  // animatör
  const [photoUri, setPhotoUri] = useState(app.animator?.photoUri);
  const [staffCode, setStaffCode] = useState(app.animator?.staffCode ?? '');
  const [specialties, setSpecialties] = useState(app.animator?.specialties ?? '');
  const [languages, setLanguages] = useState(app.animator?.languages ?? '');
  const [bio, setBio] = useState(app.animator?.bio ?? '');
  const [consent, setConsent] = useState(app.animator?.consent ?? false);

  const days = Array.from({ length: 21 }, (_, i) => addDays(new Date(), i));

  const pickPhoto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.7 });
    if (!res.canceled && res.assets[0]) setPhotoUri(res.assets[0].uri);
  };

  const finish = () => {
    if (edit && router.canGoBack()) router.back();
    else router.replace('/profile');
  };

  const submit = async () => {
    if (!hotelId) { router.push({ pathname: '/hotels', params: { from: 'register' } }); return; }
    if (role === 'guest') {
      if (!room.trim()) { notify(t('fillRequired')); return; }
      await app.registerGuest({ name: name.trim(), room: room.trim(), country: country.trim(), checkout });
      finish();
    } else {
      if (!name.trim() || !staffCode.trim()) { notify(t('fillRequired')); return; }
      if (!consent) { notify(t('consentRequired')); return; }
      await app.registerAnimator({ name: name.trim(), staffCode: staffCode.trim(), specialties, languages, bio, photoUri, consent });
      notify(t('pendingApproval'));
      finish();
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.white }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: S.xl, paddingTop: S.xl + 8, paddingBottom: insets.bottom + 40, gap: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Txt v="h1">{t('registerTitle')}</Txt>
          <IconButton icon="close" label={t('close')} onPress={() => router.back()} />
        </View>

        <Segmented value={role} onChange={setRole}
          options={[{ key: 'guest', label: t('guestRole') }, { key: 'animator', label: t('animatorRole') }]} />

        <Pressable onPress={() => router.push({ pathname: '/hotels', params: { from: 'register' } })}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: R.md, backgroundColor: C.black }}>
          <Ionicons name="business-outline" size={18} color={C.yellow} />
          <Text style={{ flex: 1, fontFamily: F.semi, fontSize: 15, color: C.white }}>{hotel?.name ?? t('chooseHotel')}</Text>
          <Text style={{ fontFamily: F.bold, fontSize: 13, color: C.yellow }}>{t('change')}</Text>
        </Pressable>

        {role === 'animator' ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t('photo')} onPress={pickPhoto}
            style={{ alignSelf: 'center', width: 112, height: 112, borderRadius: 56, borderWidth: 3, borderColor: C.yellow,
              alignItems: 'center', justifyContent: 'center', backgroundColor: C.yellowSoft, overflow: 'hidden' }}>
            {photoUri ? <Image source={{ uri: photoUri }} style={{ width: 106, height: 106, borderRadius: 53 }} /> : (
              <>
                <Ionicons name="camera-outline" size={28} color={C.black} />
                <Text style={{ fontFamily: F.semi, fontSize: 12, color: C.black, marginTop: 4 }}>{t('photo')}</Text>
              </>
            )}
          </Pressable>
        ) : null}

        <Field label={t('fullName')} value={name} onChangeText={setName} placeholder={t('fullNamePh')} autoCapitalize="words" />

        {role === 'guest' ? (
          <>
            <Field label={`${t('room')} *`} value={room} onChangeText={setRoom} placeholder={t('roomPh')} keyboardType="number-pad" />
            <View style={{ gap: 8 }}>
              <Txt v="small" style={{ fontFamily: F.semi }}>{`${t('checkout')} *`}</Txt>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                {days.map((d) => {
                  const k = dateKey(d);
                  const on = k === checkout;
                  return (
                    <Pressable key={k} onPress={() => setCheckout(k)} accessibilityRole="radio" accessibilityState={{ checked: on }}
                      style={{ width: 64, height: 64, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
                        backgroundColor: on ? C.yellow : C.muted, borderWidth: on ? 2 : 0, borderColor: C.black }}>
                      <Text style={{ fontFamily: F.semi, fontSize: 11, color: C.grey }}>{weekdayShort(lang, d)}</Text>
                      <Text style={{ fontFamily: F.num, fontSize: 18, color: C.black }}>{d.getDate()}</Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
              <Txt v="small">{longDate(lang, fromKey(checkout))}</Txt>
            </View>
            <Field label={t('country')} value={country} onChangeText={setCountry} placeholder={t('countryPh')} />
            <Notice text={t('autoDeleteNote')} />
          </>
        ) : (
          <>
            <Field label={`${t('staffCode')} *`} value={staffCode} onChangeText={setStaffCode} placeholder={t('staffCodePh')} autoCapitalize="characters" />
            <Field label={t('specialties')} value={specialties} onChangeText={setSpecialties} placeholder={t('specialtiesPh')} />
            <Field label={t('languagesSpoken')} value={languages} onChangeText={setLanguages} placeholder={t('languagesPh')} />
            <Field label={t('bio')} value={bio} onChangeText={setBio} placeholder={t('bioPh')} multiline />
            <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: consent }} onPress={() => setConsent(!consent)}
              style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', padding: 14, borderRadius: R.md,
                borderWidth: consent ? 2 : 1, borderColor: consent ? C.black : C.line, backgroundColor: consent ? C.yellowSoft : C.white }}>
              <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: C.black, alignItems: 'center', justifyContent: 'center',
                backgroundColor: consent ? C.yellow : C.white, marginTop: 1 }}>
                {consent ? <Ionicons name="checkmark" size={16} color={C.black} /> : null}
              </View>
              <Txt v="small" style={{ flex: 1, color: C.black }}>{t('animatorConsent')}</Txt>
            </Pressable>
          </>
        )}

        <Txt v="small" style={{ textAlign: 'center' }}>{t('privacyNotice')}</Txt>
        <Pressable accessibilityRole="link" onPress={() => router.push('/privacy')} style={{ alignSelf: 'center', minHeight: 32, justifyContent: 'center' }}>
          <Text style={{ fontFamily: F.bold, fontSize: 13, color: C.black, textDecorationLine: 'underline' }}>{t('readPrivacy')}</Text>
        </Pressable>
        <Button title={t('createBtn')} onPress={submit} />
        {app.role ? null : (
          <Button title={t('continueWithout')} kind="outline" icon="arrow-forward"
            onPress={() => { app.setOnboarded(); if (router.canGoBack()) router.back(); else router.replace('/'); }} />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, multiline, ...rest }: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: 8 }}>
      <Txt v="small" style={{ fontFamily: F.semi }}>{label}</Txt>
      <TextInput
        {...rest}
        multiline={multiline}
        accessibilityLabel={label}
        placeholderTextColor="#8C8C8C"
        style={{ minHeight: multiline ? 96 : 52, borderRadius: R.md, borderWidth: 1, borderColor: C.line, paddingHorizontal: 14,
          paddingVertical: multiline ? 12 : 0, fontFamily: F.body, fontSize: 16, color: C.black, backgroundColor: C.white,
          textAlignVertical: multiline ? 'top' : 'center' }}
      />
    </View>
  );
}
