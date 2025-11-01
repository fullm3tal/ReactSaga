import React, { useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { useProfilePager } from '../ProfilePagerContext';
import { ProfilePage } from '../ProfilePages';

const MessagesPage: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const counter = useRef(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // simulate a live stream of messages
    timerRef.current = setInterval(() => {
      counter.current += 1;
      setMessages((m) => [`Message #${counter.current}`, ...m].slice(0, 100));
    }, 1500) as unknown as number;

    return () => {
      if (timerRef.current) clearInterval(timerRef.current as any);
    };
  }, []);

  const pager = useProfilePager();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messages (simulated stream)</Text>
      <Button title="Clear" onPress={() => setMessages([])} />
  <View style={{ height: 8 }} />
  <Button title="Open Debug" onPress={() => pager.goToPage(ProfilePage.Profile)} />
      <FlatList
        style={{ marginTop: 12 }}
        data={messages}
        keyExtractor={(item, idx) => item + idx}
        renderItem={({ item }) => (
          <View style={styles.item}><Text>{item}</Text></View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  item: { paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' },
});

export default MessagesPage;
