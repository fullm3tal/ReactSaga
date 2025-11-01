import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';

const fetchMaybeFail = async () => {
  // intentionally call an endpoint that returns 404 to demonstrate error handling
  const r = await fetch('https://jsonplaceholder.typicode.com/invalid-endpoint');
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
};

const DebugConsolePage: React.FC = () => {
  const { data, error, isError, isLoading, refetch } = useQuery({ queryKey: ['debug-fail'], queryFn: fetchMaybeFail, retry: 0 });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Debug Console</Text>
      {isLoading && <Text>Loading...</Text>}
      {isError && (
        <View>
          <Text style={{ color: 'red' }}>Error: {(error as any)?.message ?? 'Unknown'}</Text>
          <Button title="Retry" onPress={() => refetch()} />
        </View>
      )}
      {!isError && data && <Text>{JSON.stringify(data).slice(0, 200)}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({ container: { flex: 1, padding: 12 }, title: { fontSize: 18, fontWeight: '700' } });

export default DebugConsolePage;
