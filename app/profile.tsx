import { Redirect, router } from 'expo-router';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { confirmAction } from '../src/alert';
import { Avatar, Button, Chip, DarkHeader, IconButton, Notice, Txt } from '../src/components/ui';
import { fromKey, todayKey } from '../src/data/dates';
import { useHotels } from '../src/data/source';
import { longDate, shortDate } from '../src/i18n';
import { useApp } from '../src/state/AppContext';
import { C, F, R, S } from '../src/theme';

export default function Profile() {
  const { t, L, lang, role, guest, animator, hotelId, reminderInfo, clearProfile } = useApp();
  const hotel = useHotels().find((h) => h.id === hotelId);
  if (!role) return <Redirect href="/register" />;

  const today = todayKey();
  const mine = Object.values(reminderInfo)
    .filter((r) => r.date >= today)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const split = (s?: string) => (s ?? '').split(',').map((x) => x.trim()).filter(Boolean);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }} contentContainerStyle={{ paddingBottom: 48, gap: 20 }}>
      <DarkHeader style={{ alignItems: 'center', gap: 10 }}>
        <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'space-between' }}>
          <IconButton icon="chevron-back" dark label={t('back')} onPress={() => router.back()} />
          <IconButton icon="create-outline" dark label={t('editProfile')} onPress={() => router.push({ pathname: '/register', params: { edit: '1' } })} />
        </View>
        {role === 'guest' ? (
          <View style={{ width: 96, height: 96, borderRadius: 26, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontFamily: F.bold, fontSize: 11, letterSpacing: 1.2, color: C.black }}>{t('roomShort')}</Text>
            <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontFamily: F.num, fontSize: 28, color: C.black, paddingHorizontal: 6 }}>{guest?.room}</Text>
          </View>
        ) : <Avatar size={104} uri={animator?.photoUri} />}
        <Text style={{ fontFamily: F.display, fontSize: 24, color: C.white }}>
          {(role === 'guest' ? guest?.name : animator?.name) || t('guestRole')}
        </Text>
        <Text style={{ fontFamily: F.semi, fontSize: 13, color: C.yellow }}>
          {role === 'guest' ? t('guestRole') : t('animatorRole')}{hotel ? ` · ${hotel.name}` : ''}
        </Text>
      </DarkHeader>

      {role === 'guest' && guest ? (
        <>
          <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: S.xl }}>
            <Stat value={String(mine.length)} label={t('reminders')} yellow />
            <Stat value={guest.country || '—'} label={t('country')} />
            <Stat value={shortDate(lang, fromKey(guest.checkout))} label={t('checkout')} />
          </View>
          <View style={{ paddingHorizontal: S.xl }}>
            <Notice text={t('deleteNotice', { date: longDate(lang, fromKey(guest.checkout)) })} tone="line" />
          </View>
          <View style={{ paddingHorizontal: S.xl, gap: 10 }}>
            <Txt v="label">{t('myReminders')}</Txt>
            {mine.length ? mine.map((r, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: R.md, borderWidth: 1, borderColor: C.line }}>
                <Txt v="time" style={{ width: 56 }}>{r.time}</Txt>
                <Txt v="bodyStrong" style={{ flex: 1 }}>{L(r.title)}</Txt>
                <Txt v="small">{r.date === today ? t('today') : shortDate(lang, fromKey(r.date))}</Txt>
              </View>
            )) : <Txt v="small">{t('noReminders')}</Txt>}
          </View>
        </>
      ) : null}

      {role === 'animator' && animator ? (
        <View style={{ paddingHorizontal: S.xl, gap: 16 }}>
          <Notice icon="hourglass-outline" text={t('pendingApproval')} />
          {animator.bio ? <Txt v="body">{animator.bio}</Txt> : null}
          {split(animator.specialties).length ? (
            <View style={{ gap: 8 }}>
              <Txt v="label">{t('specialtiesTitle')}</Txt>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                {split(animator.specialties).map((x) => <Chip key={x} label={x} tone="dark" />)}
              </View>
            </View>
          ) : null}
          {split(animator.languages).length ? (
            <View style={{ gap: 8 }}>
              <Txt v="label">{t('languagesTitle')}</Txt>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                {split(animator.languages).map((x) => <Chip key={x} label={x} />)}
              </View>
            </View>
          ) : null}
        </View>
      ) : null}

      <View style={{ paddingHorizontal: S.xl }}>
        <Button title={t('deleteNow')} kind="outline" icon="trash-outline"
          onPress={() => confirmAction(`${t('deleteNow')}?`, t('deleteNow'), t('cancel'), async () => {
            await clearProfile();
            if (router.canGoBack()) router.back(); else router.replace('/');
          })} />
      </View>
    </ScrollView>
  );
}

function Stat({ value, label, yellow }: { value: string; label: string; yellow?: boolean }) {
  return (
    <View style={{ flex: 1, padding: 12, borderRadius: R.md, backgroundColor: yellow ? C.yellowSoft : C.muted, gap: 2 }}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontFamily: F.display, fontSize: 20, color: C.black }}>{value}</Text>
      <Text style={{ fontFamily: F.medium, fontSize: 12, color: yellow ? C.black : C.grey }}>{label}</Text>
    </View>
  );
}
