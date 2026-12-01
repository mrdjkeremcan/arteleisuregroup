import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState, StoriesRow } from '../../src/components/blocks';
import { Avatar, BrandAvatar, Media, Txt } from '../../src/components/ui';
import { firebaseEnabled } from '../../src/data/firebase';
import { likePost, useHotels, usePosts, useStories } from '../../src/data/source';
import { Post } from '../../src/data/types';
import { timeAgo } from '../../src/i18n';
import { useApp } from '../../src/state/AppContext';
import { C, F, S } from '../../src/theme';

export default function Feed() {
  const insets = useSafeAreaInsets();
  const { t, hotelId } = useApp();
  const hotel = useHotels().find((h) => h.id === hotelId);
  const stories = useStories(hotelId);
  const posts = usePosts(hotelId);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }} contentContainerStyle={{ paddingTop: insets.top + S.lg, paddingBottom: 48 }}>
      <View style={{ paddingHorizontal: S.xl, gap: 2, marginBottom: S.lg }}>
        <Txt v="label">{hotel?.name ?? ''}</Txt>
        <Txt v="h1">{t('feedTitle')}</Txt>
      </View>
      <StoriesRow stories={stories} />
      <View style={{ height: 1, backgroundColor: C.line, marginTop: S.lg }} />
      {posts.length ? posts.map((p) => <PostCard key={p.id} post={p} hotelName={hotel?.name ?? 'ARTE'} />)
        : <EmptyState icon="images-outline" text={t('noPosts')} />}
    </ScrollView>
  );
}

function PostCard({ post, hotelName }: { post: Post; hotelName: string }) {
  const { t, L, lang, liked, toggleLike, hotelId } = useApp();
  const on = !!liked[post.id];
  // Firebase açıkken sayı sunucudan canlı gelir; demo modunda yerel beğeni eklenir.
  const count = post.likes + (on && !firebaseEnabled ? 1 : 0);
  const author = post.authorName ?? hotelName;
  return (
    <View style={{ paddingTop: S.lg, gap: 10 }}>
      <Pressable
        disabled={!post.animatorId}
        onPress={() => post.animatorId && router.push(`/animator/${post.animatorId}`)}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: S.xl }}
      >
        {post.animatorId ? <Avatar size={38} /> : <BrandAvatar size={38} />}
        <View style={{ flex: 1 }}>
          <Txt v="bodyStrong">{author}</Txt>
          <Txt v="small">{[L(post.place), timeAgo(post.createdAt, lang)].filter(Boolean).join(' · ')}</Txt>
        </View>
      </Pressable>
      <Media uri={post.mediaUrl} style={{ width: '100%', aspectRatio: 1 }} />
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: S.md }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('like')}
          accessibilityState={{ selected: on }}
          onPress={() => {
            const next = toggleLike(post.id);
            if (hotelId) likePost(hotelId, post.id, next ? 1 : -1).catch(() => undefined);
          }}
          style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name={on ? 'heart' : 'heart-outline'} size={26} color={on ? C.heart : C.black} />
        </Pressable>
        <Txt v="bodyStrong" accessibilityLabel={`${t('likesA11y')}: ${count}`}>{count}</Txt>
      </View>
      <Txt v="body" style={{ paddingHorizontal: S.xl }}>{L(post.caption)}</Txt>
    </View>
  );
}
