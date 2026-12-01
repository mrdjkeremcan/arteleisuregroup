import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StringKey } from '../../src/i18n';
import { useApp } from '../../src/state/AppContext';
import { C, F } from '../../src/theme';

type Base = 'home' | 'calendar' | 'images' | 'notifications' | 'settings';
const ITEMS: Record<string, { icon: Base; label: StringKey }> = {
  index: { icon: 'home', label: 'tabHome' },
  program: { icon: 'calendar', label: 'tabProgram' },
  feed: { icon: 'images', label: 'tabFeed' },
  notifications: { icon: 'notifications', label: 'tabNotifications' },
  settings: { icon: 'settings', label: 'tabSettings' },
};

type TabBarProps = {
  state: { index: number; routes: { key: string; name: string }[] };
  navigation: { emit: (e: { type: 'tabPress'; target: string; canPreventDefault: true }) => { defaultPrevented: boolean }; navigate: (name: string) => void };
};

function TabBar({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const { t } = useApp();
  return (
    <View style={{ backgroundColor: C.black, flexDirection: 'row', paddingTop: 10, paddingBottom: Math.max(insets.bottom, 12),
      borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -24 }}>
      {state.routes.map((route, i) => {
        const item = ITEMS[route.name];
        if (!item) return null;
        const on = state.index === i;
        const icon = (on ? item.icon : `${item.icon}-outline`) as React.ComponentProps<typeof Ionicons>['name'];
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={t(item.label)}
            onPress={() => {
              const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!on && !e.defaultPrevented) navigation.navigate(route.name);
            }}
            style={{ flex: 1, alignItems: 'center', gap: 4, minHeight: 50 }}
          >
            <View style={{ width: 52, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
              backgroundColor: on ? C.yellow : 'transparent' }}>
              <Ionicons name={icon} size={20} color={on ? C.black : C.greyOnDark} />
            </View>
            <Text numberOfLines={1} adjustsFontSizeToFit
              style={{ fontFamily: F.semi, fontSize: 11, color: on ? C.white : C.greyOnDark, paddingHorizontal: 2 }}>
              {t(item.label)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: C.white } }}
      tabBar={(props) => <TabBar {...(props as unknown as TabBarProps)} />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="program" />
      <Tabs.Screen name="feed" />
      <Tabs.Screen name="notifications" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
