import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useQuery } from '@tanstack/react-query';

const fetchPosts = async () => {
  const r = await fetch('https://jsonplaceholder.typicode.com/posts');
  return r.json();
};

const AnalyticsPage: React.FC = () => {
  const { data: posts, isLoading } = useQuery({ queryKey: ['posts-all'], queryFn: fetchPosts });

  const heavyComputation = (items: any[] = []) => {
    // simulate heavy computation: word frequency across all post bodies
    const map: Record<string, number> = {};
    for (const p of items) {
      const words = String(p.body || '')
        .toLowerCase()
        .replace(/[^a-z\s]/g, '')
        .split(/\s+/)
        .filter(Boolean);
      for (const w of words) map[w] = (map[w] || 0) + 1;
    }
    // return top 10
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 10);
  };

  const top = useMemo(() => heavyComputation(posts ?? []), [posts]);

  if (isLoading) return <Text>Loading analytics...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Analytics</Text>
      <Text style={{ marginBottom: 8 }}>Top words across posts:</Text>
      {top.map(([word, count]) => (
        <View key={word} style={styles.row}>
          <Text style={{ fontWeight: '700' }}>{word}</Text>
          <Text>{count}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#f1f1f1' },
});

export default AnalyticsPage;
