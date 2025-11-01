import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Dimensions, ScrollView, TouchableOpacity, Text, FlatList, ListRenderItemInfo, InteractionManager } from 'react-native';
import PagerView from 'react-native-pager-view';
import { useWindowDimensions } from 'react-native';
import { ProfilePagerContext } from './ProfilePagerContext';
import { ProfilePage } from './ProfilePages';

import UserProfilePage from './pages/UserProfilePage';
import PostsListPage from './pages/PostsListPage';
import AlbumsGalleryPage from './pages/AlbumsGalleryPage';
import TodosManagerPage from './pages/TodosManagerPage';
import SettingsPage from './pages/SettingsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import MessagesPage from './pages/MessagesPage';
import MediaUploaderPage from './pages/MediaUploaderPage';
import FriendsNetworkPage from './pages/FriendsNetworkPage';
import DebugConsolePage from './pages/DebugConsolePage';
import { useRoute } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PAGES = [
  UserProfilePage,
  PostsListPage,
  AlbumsGalleryPage,
  TodosManagerPage,
  SettingsPage,
  AnalyticsPage,
  MessagesPage,
  MediaUploaderPage,
  FriendsNetworkPage,
  DebugConsolePage,
];

function ProfileScreen() {
  
  const route = useRoute()
  const initialPage = 5
  const [page, setPage] = useState<number>(0);
  const [mountKeys, setMountKeys] = useState<number[]>(() => Array(PAGES.length).fill(Date.now()));
  const pagerRef = useRef<any>(null);
  const scrollRef = useRef<FlatList>(null);
  const [tabsLayout, setTabsLayout] = useState<{ x: number; width: number }[]>([]);
  const { width: windowWidth } = useWindowDimensions();

  const [itemLayouts, setItemLayouts] = useState<number[]>([]);

  const onItemLayout = (event, index) => {
    const { width } = event.nativeEvent.layout;
    setItemLayouts((prev) => {
      const newLayouts = [...prev];
      newLayouts[index] = width;
      return newLayouts;
    });
  };

  // derive tab titles directly from the ProfilePage enum to keep a single source of truth
  const titles = React.useMemo(() => Object.values(ProfilePage), []);

  const handleTabPress = (idx: number) => {
    // bump mount key for the page so it remounts (clears state, re-runs queries)
    setMountKeys((prev) => {
      const next = prev.slice();
      next[idx] = Date.now();
      return next;
    });
    setPage(idx);
    // move pager to the selected page programmatically
    try {
      pagerRef.current?.setPage(idx);
    } catch (e) {
      // ignore if method not available
    }
    // scroll the tabs so selected tab is visible and ideally centered
    const layout = tabsLayout[idx];
    if (layout && scrollRef.current) {
      const centerX = layout.x + layout.width / 2;
      const scrollTo = Math.max(0, centerX - windowWidth / 2);
      try {
        scrollRef.current.scrollToOffset({ offset: scrollTo, animated: true });
      } catch (e) {
        // some RN versions require different call signature; ignore errors
      }
    }
  };

  const nameToIndex = React.useMemo(() => {
    const map: Record<string, number> = {};
    titles.forEach((t, i) => (map[t] = i));
    return map;
  }, [titles]);

  const handleTabPressByEnum = (pageEnum: ProfilePage) => {
    const idx = nameToIndex[pageEnum as string];
    if (typeof idx === 'number') handleTabPress(idx);
  };


  const renderItem = ({ item: t, index: i }: ListRenderItemInfo<any>) => (
    <View onLayout={(e) => onItemLayout(e, i)} style={{}}>
      <TouchableOpacity
        key={t}
        onPress={() => handleTabPress(i)}
        style={[styles.tab, i === page ? styles.tabActive : undefined]}
        onLayout={(e) => {
          const layout = e.nativeEvent.layout;
          setTabsLayout((prev) => {
            const next = prev.slice();
            next[i] = { x: layout.x, width: layout.width };
            return next;
          });
        }}
      >
        <Text style={[styles.tabText, i === page ? styles.tabTextActive : undefined]}>{t}</Text>
      </TouchableOpacity>
    </View>
  );

  const scrollToIndex = (index: number) => {
    if (!itemLayouts.length) return;
    const offset =
      itemLayouts.slice(0, index).reduce((sum, w) => sum + w, 0) -
      (SCREEN_WIDTH / 2 - itemLayouts[index] / 2);
    scrollRef.current?.scrollToOffset({ offset, animated: true });
  };

useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      scrollRef.current?.scrollToIndex({ index: initialPage, animated: true });
    });
}, []);

  const onScrollToIndexFailed = (info: {
    index: number;
    highestMeasuredFrameIndex: number;
    averageItemLength: number;
  }) => {
    const offset = info.averageItemLength * info.index;
    scrollRef.current?.scrollToOffset({ offset })
    setTimeout(() => scrollRef.current?.scrollToIndex({ index: info.index }), 100)
  }

  return (
    <ProfilePagerContext.Provider value={{ goToPage: handleTabPressByEnum }}>
      <View style={styles.container}>
        <FlatList
          ref={scrollRef}
          data={titles}
          keyExtractor={(item) => item}
          renderItem={renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
          onScrollToIndexFailed={onScrollToIndexFailed}

        />

        <PagerView
          ref={pagerRef}
          style={styles.pager}
          initialPage={0}
          onPageSelected={(e) => setPage(e.nativeEvent.position)}
          scrollEnabled={false} // disable swipe — pages open only via tabs
          offscreenPageLimit={1}
        >
          {PAGES.map((Comp, idx) => (
            <View key={idx} style={styles.page}>
              {/* Only mount the active page component so it reloads when selected */}
              {idx === page ? <Comp key={String(mountKeys[idx])} /> : null}
            </View>
          ))}
        </PagerView>
      </View>
    </ProfilePagerContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pager: { flex: 1 },
  page: { flex: 1, width, backgroundColor: '#fff' },
  tabs: { paddingHorizontal: 8, paddingVertical: 8, alignItems: 'center' },
  tab: { paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.04)' },
  tabActive: { backgroundColor: '#007AFF' },
  tabText: { color: '#333', fontWeight: '600' },
  tabTextActive: { color: '#fff' },
});

export default ProfileScreen;