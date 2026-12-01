import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BrandAvatar, IconButton, Media } from '../../src/components/ui';
import { useStories } from '../../src/data/source';
import { useApp } from '../../src/state/AppContext';
import { C, F } from '../../src/theme';

const DURATION = 5000;

export default function StoryViewer() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { hotelId, markStorySeen, t, L } = useApp();
  const stories = useStories(hotelId);
  const [index, setIndex] = useState(Number(id) || 0);
  const progress = useRef(new Animated.Value(0)).current;
  const story = stories[index];

  useEffect(() => {
    if (!story) return;
    markStorySeen(story.id);
    progress.setValue(0);
    const anim = Animated.timing(progress, { toValue: 1, duration: DURATION, easing: Easing.linear, useNativeDriver: false });
    anim.start(({ finished }) => { if (finished) go(1); });
    return () => anim.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, story?.id]);

  const go = (dir: 1 | -1) => {
    const next = index + dir;
    if (next < 0) return;
    if (next >= stories.length) router.back();
    else setIndex(next);
  };

  if (!story) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000', paddingTop: insets.top + 8, alignItems: 'flex-end', paddingRight: 12 }}>
        <IconButton icon="close" dark label={t('close')} onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#000', paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}>
      <View style={{ flexDirection: 'row', gap: 4, paddingHorizontal: 12 }}>
        {stories.map((s, i) => (
          <View key={s.id} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: '#4A4A4A', overflow: 'hidden' }}>
            <Animated.View style={{ height: 3, backgroundColor: C.white,
              width: i < index ? '100%' : i > index ? '0%' : progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingTop: 12 }}>
        <BrandAvatar size={36} light />
        <Text style={{ flex: 1, fontFamily: F.bold, fontSize: 15, color: C.white }}>{L(story.label)}</Text>
        <IconButton icon="close" dark label={t('close')} onPress={() => router.back()} />
      </View>
      <View style={{ flex: 1, margin: 12, borderRadius: 20, overflow: 'hidden' }}>
        <Media uri={story.mediaUrl} dark icon="sunny-outline" style={{ flex: 1 }} />
        <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, flexDirection: 'row' }}>
          <Pressable accessibilityLabel={t('previous')} style={{ flex: 1 }} onPress={() => go(-1)} />
          <Pressable accessibilityLabel={t('next')} style={{ flex: 2 }} onPress={() => go(1)} />
        </View>
      </View>
      <Text style={{ paddingHorizontal: 20, fontFamily: F.semi, fontSize: 17, lineHeight: 24, color: C.white }}>{L(story.caption)}</Text>
    </View>
  );
}
