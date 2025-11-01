import React from 'react';
import { View, Text, FlatList, Image, ActivityIndicator, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';

const fetchAlbums = async () => {
  const r = await fetch('https://jsonplaceholder.typicode.com/albums');
  return r.json();
};
const fetchPhotos = async () => {
  const r = await fetch('https://jsonplaceholder.typicode.com/photos');
  return r.json();
};

const AlbumsGalleryPage: React.FC = () => {
  const { data: albums, isLoading: aLoading } = useQuery({ queryKey: ['albums'], queryFn: fetchAlbums });
  const { data: photos, isLoading: pLoading } = useQuery({ queryKey: ['photos'], queryFn: fetchPhotos });

  if (aLoading || pLoading) return <ActivityIndicator style={{ flex: 1 }} />;

  // merge first album with its photos
  const album = albums?.[0];
  const albumPhotos = photos?.filter((ph: any) => ph.albumId === album.id) ?? [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{album?.title ?? 'Album'}</Text>
      <FlatList
        data={albumPhotos}
        keyExtractor={(item) => String(item.id)}
        numColumns={3}
        renderItem={({ item }) => (
          <Image source={{ uri: item.thumbnailUrl }} style={styles.thumb} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  thumb: { width: 100, height: 100, margin: 4 },
});

export default AlbumsGalleryPage;
