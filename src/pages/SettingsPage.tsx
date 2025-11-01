import React, { useState, useEffect } from 'react';
import { View, Text, Switch, StyleSheet, Button } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';

const SettingsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [notifications, setNotifications] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [syncInterval, setSyncInterval] = useState<number>(15);

  useEffect(() => {
    // hydrate from query cache if present
    const cached = queryClient.getQueryData(['settings']) as any | undefined;
    if (cached) {
      setNotifications(Boolean(cached.notifications));
      setDarkMode(Boolean(cached.darkMode));
      setSyncInterval(Number(cached.syncInterval) || 15);
    }
  }, [queryClient]);

  const save = () => {
    queryClient.setQueryData(['settings'], { notifications, darkMode, syncInterval });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.row}>
        <Text>Notifications</Text>
        <Switch value={notifications} onValueChange={setNotifications} />
      </View>
      <View style={styles.row}>
        <Text>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>
      <View style={styles.row}>
        <Text>Sync Interval: {syncInterval} min</Text>
        <View style={{ flexDirection: 'row' }}>
          <Button title="-" onPress={() => setSyncInterval((s) => Math.max(1, s - 5))} />
          <Button title="+" onPress={() => setSyncInterval((s) => s + 5)} />
        </View>
      </View>
      <Button title="Save settings" onPress={save} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
});

export default SettingsPage;
