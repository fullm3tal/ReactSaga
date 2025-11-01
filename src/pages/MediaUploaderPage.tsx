import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList } from 'react-native';

const createFakeUpload = (id: number, onProgress: (p: number) => void) => {
  let progress = 0;
  const t = setInterval(() => {
    progress += Math.random() * 20;
    onProgress(Math.min(100, Math.round(progress)));
    if (progress >= 100) clearInterval(t);
  }, 300);
  return () => clearInterval(t);
};

const MediaUploaderPage: React.FC = () => {
  const [uploads, setUploads] = useState<{ id: number; progress: number }[]>([]);

  const startUpload = () => {
    const id = Date.now();
    setUploads((u) => [{ id, progress: 0 }, ...u]);
    createFakeUpload(id, (p) => setUploads((prev) => prev.map((x) => (x.id === id ? { ...x, progress: p } : x))));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Media Uploader (simulated)</Text>
      <Button title="Start upload" onPress={startUpload} />
      <FlatList
        style={{ marginTop: 12 }}
        data={uploads}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>Upload #{item.id % 1000}</Text>
            <Text>{item.progress}%</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  item: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' },
});

export default MediaUploaderPage;
