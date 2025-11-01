import React, { useReducer } from 'react';
import { View, Text, StyleSheet, TextInput, Button, ActivityIndicator } from 'react-native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useProfilePager } from '../ProfilePagerContext';
import { ProfilePage } from '../ProfilePages';

type User = { id: number; name: string; email: string; phone?: string };

const fetchUser = async () => {
  const r = await fetch('https://jsonplaceholder.typicode.com/users/1');
  return (await r.json()) as User;
};

type State = { name: string; email: string; saving: boolean };

type Action =
  | { type: 'set'; payload: Partial<State> }
  | { type: 'saving'; payload: boolean };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'set':
      return { ...state, ...action.payload };
    case 'saving':
      return { ...state, saving: action.payload };
    default:
      return state;
  }
}

const UserProfilePage: React.FC = () => {
  const queryClient = useQueryClient();
  const pager = useProfilePager();
  const { data, isLoading } = useQuery({ queryKey: ['user', 1], queryFn: fetchUser });

  const [state, dispatch] = useReducer(reducer, {
    name: data?.name ?? '',
    email: data?.email ?? '',
    saving: false,
  });

  // keep local form in sync when data arrives
  React.useEffect(() => {
    if (data) {
      dispatch({ type: 'set', payload: { name: data.name, email: data.email } });
    }
  }, [data]);

  const mutation = useMutation<User, any, Partial<User>>({
  mutationFn: (payload: Partial<User>) => fetch('https://jsonplaceholder.typicode.com/users/1', { method: 'PUT', body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json' } }).then((r) => r.json()),
    onMutate: () => dispatch({ type: 'saving', payload: true }),
    onSuccess: (updated) => {
      // update cached user immediately
      queryClient.setQueryData(['user', 1], updated as User);
      const u = updated as User;
      dispatch({ type: 'set', payload: { name: u.name, email: u.email } });
    },
    onSettled: () => dispatch({ type: 'saving', payload: false }),
  });

  const save = () => {
    mutation.mutate({ name: state.name, email: state.email });
  };

  if (isLoading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Profile</Text>
      <TextInput
        placeholder="Name"
        value={state.name}
        onChangeText={(t) => dispatch({ type: 'set', payload: { name: t } })}
        style={styles.input}
      />
      <TextInput
        placeholder="Email"
        value={state.email}
        onChangeText={(t) => dispatch({ type: 'set', payload: { email: t } })}
        style={styles.input}
      />
  <Button title={state.saving ? 'Saving...' : 'Save'} onPress={save} disabled={state.saving} />
      <View style={{ height: 8 }} />
      <Button title="Open Settings" onPress={() => pager.goToPage(ProfilePage.Settings)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 20, marginBottom: 12, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 8, marginBottom: 12, borderRadius: 6 },
});

export default UserProfilePage;
