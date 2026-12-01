import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Image, Pressable, StyleProp, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, F, R, S, shadow } from '../theme';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];

// ---------- Typography ----------
type Variant = 'hero' | 'h1' | 'h2' | 'h3' | 'body' | 'bodyStrong' | 'small' | 'label' | 'time';
const variants: Record<Variant, TextStyle> = {
  hero: { fontFamily: F.display, fontSize: 32, lineHeight: 38, color: C.black, letterSpacing: -0.6 },
  h1: { fontFamily: F.display, fontSize: 28, lineHeight: 34, color: C.black, letterSpacing: -0.4 },
  h2: { fontFamily: F.display, fontSize: 21, lineHeight: 27, color: C.black, letterSpacing: -0.2 },
  h3: { fontFamily: F.bold, fontSize: 16, lineHeight: 21, color: C.black },
  body: { fontFamily: F.body, fontSize: 15, lineHeight: 21, color: C.black },
  bodyStrong: { fontFamily: F.semi, fontSize: 15, lineHeight: 20, color: C.black },
  small: { fontFamily: F.body, fontSize: 13, lineHeight: 18, color: C.grey },
  label: { fontFamily: F.bold, fontSize: 12, lineHeight: 16, letterSpacing: 1.4, color: C.grey },
  time: { fontFamily: F.num, fontSize: 18, lineHeight: 22, color: C.black },
};

export function Txt({ v = 'body', style, ...rest }: TextProps & { v?: Variant }) {
  return <Text {...rest} style={[variants[v], style]} />;
}

// ---------- Buttons ----------
type BtnKind = 'yellow' | 'dark' | 'outline' | 'ghost' | 'light';
export function Button({
  title, onPress, kind = 'yellow', icon, style, small, disabled,
}: {
  title: string; onPress?: () => void; kind?: BtnKind; icon?: IconName; style?: StyleProp<ViewStyle>; small?: boolean; disabled?: boolean;
}) {
  const bg = kind === 'yellow' ? C.yellow : kind === 'dark' ? C.black : 'transparent';
  const fg = kind === 'dark' || kind === 'light' ? C.white : C.black;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, height: small ? 40 : 52, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
        kind === 'outline' && { borderWidth: 1, borderColor: C.line },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={small ? 16 : 18} color={fg} /> : null}
      <Text style={{ fontFamily: F.bold, fontSize: small ? 13 : 15, color: fg }}>{title}</Text>
    </Pressable>
  );
}

export function IconButton({
  icon, onPress, label, dark, size = 44, style, color,
}: {
  icon: IconName; onPress?: () => void; label: string; dark?: boolean; size?: number; style?: StyleProp<ViewStyle>; color?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        { width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center',
          backgroundColor: dark ? C.ink2 : C.muted, opacity: pressed ? 0.8 : 1 },
        style,
      ]}
    >
      <Ionicons name={icon} size={size * 0.45} color={color ?? (dark ? C.white : C.black)} />
    </Pressable>
  );
}

export function LinkText({ title, onPress, light }: { title: string; onPress: () => void; light?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={10} style={{ minHeight: 44, justifyContent: 'center' }}>
      <Text style={{ fontFamily: F.bold, fontSize: 13, color: light ? C.yellow : C.black, textDecorationLine: 'underline' }}>{title}</Text>
    </Pressable>
  );
}

// ---------- Surfaces ----------
export function Card({ children, style, onPress }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [styles.card, style, pressed && { opacity: 0.9 }]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Txt v="label">{title}</Txt>
      {action && onAction ? <LinkText title={action} onPress={onAction} /> : null}
    </View>
  );
}

export function Chip({ label, tone = 'soft' }: { label: string; tone?: 'soft' | 'dark' | 'yellow' }) {
  const bg = tone === 'dark' ? C.black : tone === 'yellow' ? C.yellow : C.yellowSoft;
  const fg = tone === 'dark' ? C.white : C.black;
  return (
    <View style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: R.pill, backgroundColor: bg }}>
      <Text style={{ fontFamily: F.semi, fontSize: 13, color: fg }}>{label}</Text>
    </View>
  );
}

/** Siyah, alt köşeleri yuvarlak üst alan. */
export function DarkHeader({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[{ backgroundColor: C.black, paddingTop: insets.top + S.md, paddingHorizontal: S.xl, paddingBottom: S.xl,
      borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }, style]}>
      {children}
    </View>
  );
}

// ARTE LEISURE GROUP logosu (orijinal logodan çizilmiş vektörden üretildi).
const LOGO = { white: require('../../assets/logo-white.png'), black: require('../../assets/logo-black.png') };
const MARK = { white: require('../../assets/mark-white.png'), black: require('../../assets/mark-black.png') };
const LOGO_RATIO = 2.0363; // arte + LEISURE GROUP
const MARK_RATIO = 2.8378; // yalnızca "arte"

export function Logo({ tone = 'white', height = 36 }: { tone?: 'white' | 'black'; height?: number }) {
  return (
    <Image source={LOGO[tone]} accessibilityRole="image" accessibilityLabel="ARTE LEISURE GROUP"
      style={{ height, width: height * LOGO_RATIO }} resizeMode="contain" />
  );
}

/** Yuvarlak marka avatarı — otelin kendi paylaşımlarında ve hikâyelerde. */
export function BrandAvatar({ size = 38, light }: { size?: number; light?: boolean }) {
  const w = size * 0.72;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: light ? C.white : C.black,
      alignItems: 'center', justifyContent: 'center' }}>
      <Image source={MARK[light ? 'black' : 'white']} style={{ width: w, height: w / MARK_RATIO }} resizeMode="contain" />
    </View>
  );
}

// ---------- Media ----------
export function Media({
  uri, style, label, dark, icon = 'image-outline',
}: { uri?: string; style?: StyleProp<ViewStyle>; label?: string; dark?: boolean; icon?: IconName }) {
  if (uri) return <Image source={{ uri }} style={[{ backgroundColor: C.muted }, style as object]} resizeMode="cover" />;
  return (
    <View style={[{ backgroundColor: dark ? C.ink2 : C.yellowSoft, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }, style]}>
      <View style={[styles.deco, { backgroundColor: dark ? C.ink3 : C.yellowMid }]} />
      <Ionicons name={icon} size={30} color={dark ? C.yellow : C.black} />
      {label ? <Text style={{ marginTop: 6, fontFamily: F.semi, fontSize: 12, color: dark ? C.yellow : C.black }}>{label}</Text> : null}
    </View>
  );
}

export function Avatar({ uri, size = 64, ring = true, dark = true }: { uri?: string; size?: number; ring?: boolean; dark?: boolean }) {
  const inner = size - (ring ? 8 : 0);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: ring ? 3 : 0, borderColor: C.yellow,
      alignItems: 'center', justifyContent: 'center' }}>
      {uri ? (
        <Image source={{ uri }} style={{ width: inner, height: inner, borderRadius: inner / 2 }} />
      ) : (
        <View style={{ width: inner, height: inner, borderRadius: inner / 2, backgroundColor: dark ? C.black : C.muted,
          alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="person" size={inner * 0.45} color={dark ? C.white : C.black} />
        </View>
      )}
    </View>
  );
}

export function BellButton({ on, onPress, label }: { on: boolean; onPress: () => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: on }}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center',
        backgroundColor: on ? C.yellow : C.muted, transform: [{ scale: pressed ? 0.94 : 1 }] }]}
    >
      <Ionicons name={on ? 'notifications' : 'notifications-outline'} size={20} color={C.black} />
    </Pressable>
  );
}

export function Segmented<T extends string>({
  options, value, onChange, dark,
}: { options: { key: T; label: string }[]; value: T; onChange: (k: T) => void; dark?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: dark ? C.ink2 : C.muted, borderRadius: R.md, padding: 4, gap: 4 }}>
      {options.map((o) => {
        const on = o.key === value;
        return (
          <Pressable
            key={o.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(o.key)}
            style={{ flex: 1, height: 44, borderRadius: 11, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
              backgroundColor: on ? C.yellow : 'transparent' }}
          >
            <Text numberOfLines={1} adjustsFontSizeToFit
              style={{ fontFamily: F.bold, fontSize: 14, color: on ? C.black : dark ? C.greyOnDark : C.grey }}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Notice({ icon = 'time-outline', text, tone = 'yellow' }: { icon?: IconName; text: string; tone?: 'yellow' | 'line' }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10, padding: 14, borderRadius: R.md,
      backgroundColor: tone === 'yellow' ? C.yellowSoft : C.white, borderWidth: tone === 'line' ? 1 : 0, borderColor: C.line }}>
      <Ionicons name={icon} size={18} color={C.black} />
      <Txt v="small" style={{ flex: 1, color: C.black }}>{text}</Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: { borderRadius: R.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 18 },
  card: { backgroundColor: C.white, borderRadius: R.lg, padding: S.lg, borderWidth: 1, borderColor: C.line, ...shadow, shadowOpacity: 0.05 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: S.xl, minHeight: 32 },
  deco: { position: 'absolute', width: 180, height: 180, borderRadius: 90, right: -60, top: -70, opacity: 0.6 },
});
