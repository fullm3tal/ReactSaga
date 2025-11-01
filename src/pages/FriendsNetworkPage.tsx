import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';

// generate a synthetic friends graph and compute degree of separation from node 0
const generateGraph = (n = 1000) => {
  const graph: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    const connections = Math.floor(Math.random() * 5) + 1;
    for (let j = 0; j < connections; j++) {
      const to = Math.floor(Math.random() * n);
      if (to !== i && !graph[i].includes(to)) graph[i].push(to);
    }
  }
  return graph;
};

const bfsDegrees = (graph: number[][], start = 0) => {
  const n = graph.length;
  const dist = Array(n).fill(-1);
  const q: number[] = [start];
  dist[start] = 0;
  while (q.length) {
    const cur = q.shift()!;
    for (const nb of graph[cur]) {
      if (dist[nb] === -1) {
        dist[nb] = dist[cur] + 1;
        q.push(nb);
      }
    }
  }
  return dist;
};

const FriendsNetworkPage: React.FC = () => {
  const [graph] = useState(() => generateGraph(2000));
  const [degrees, setDegrees] = useState<number[] | null>(null);
  const [computing, setComputing] = useState(false);

  const compute = () => {
    setComputing(true);
    setTimeout(() => {
      const d = bfsDegrees(graph, 0);
      setDegrees(d);
      setComputing(false);
    }, 50);
  };

  const reachable = useMemo(() => (degrees ? degrees.filter((d) => d >= 0).length : 0), [degrees]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Friends Network</Text>
      <Button title={computing ? 'Computing...' : 'Compute degrees'} onPress={compute} disabled={computing} />
      <Text style={{ marginTop: 12 }}>Reachable nodes: {reachable}</Text>
      <ScrollView style={{ marginTop: 12 }}>
        {degrees && degrees.slice(0, 50).map((d, i) => (
          <Text key={i}>Node {i}: {d}</Text>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700' },
});

export default FriendsNetworkPage;
