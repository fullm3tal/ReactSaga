import React from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Button } from 'react-native';
import { useProfilePager } from '../ProfilePagerContext';
import { ProfilePage } from '../ProfilePages';
import { useInfiniteQuery } from '@tanstack/react-query';

const PAGE_SIZE = 10;

const fetchPosts = async ({ pageParam = 1 }: { pageParam?: number }) => {
  const resp = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${PAGE_SIZE}&_page=${pageParam}`);
  const res = await resp.json();
  return { data: res as any[], nextPage: (res as any[]).length === PAGE_SIZE ? pageParam + 1 : undefined };
};

const PostsListPage: React.FC = () => {
  const { data, fetchNextPage, isFetchingNextPage, isLoading, refetch } = useInfiniteQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    getNextPageParam: (last: { data: any[]; nextPage?: number }) => last.nextPage,
    initialPageParam: 1,
  } as any);

  const pager = useProfilePager();

  if (isLoading) return <ActivityIndicator style={{ flex: 1 }} />;

  const flatData = data?.pages.flatMap((p: any) => p.data) ?? [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Posts</Text>
      <FlatList
        data={flatData}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.post}>
            <Text style={styles.postTitle}>{item.title}</Text>
            <Text numberOfLines={2}>{item.body}</Text>
          </View>
        )}
        onEndReached={() => fetchNextPage()}
        ListFooterComponent={() => (
          <View style={{ padding: 12 }}>
            {isFetchingNextPage ? <ActivityIndicator /> : <Button title="Load more" onPress={() => fetchNextPage()} />}
          </View>
        )}
      />
      <Button title="Refresh" onPress={() => refetch()} />
      <View style={{ height: 8 }} />
      <Button title="Open Profile" onPress={() => pager.goToPage(ProfilePage.Profile)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  post: { padding: 8, borderBottomWidth: 1, borderColor: '#eee' },
  postTitle: { fontWeight: '700', marginBottom: 4 },
});

export default PostsListPage;
