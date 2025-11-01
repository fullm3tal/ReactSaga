import React, { useReducer } from 'react';
import { View, Text, FlatList, StyleSheet, Button, TextInput } from 'react-native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const fetchTodos = async () => {
  const r = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=20');
  return r.json();
};

type Todo = { id: number; title: string; completed: boolean };

type State = { list: Todo[]; draft: string };

type Action = { type: 'set'; payload: Todo[] } | { type: 'toggle'; payload: number } | { type: 'add'; payload: string } | { type: 'setDraft'; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'set':
      return { ...state, list: action.payload };
    case 'toggle':
      return { ...state, list: state.list.map((t) => (t.id === action.payload ? { ...t, completed: !t.completed } : t)) };
    case 'add':
      return { ...state, list: [{ id: Date.now(), title: action.payload, completed: false }, ...state.list], draft: '' };
    case 'setDraft':
      return { ...state, draft: action.payload };
    default:
      return state;
  }
}

const TodosManagerPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['todos'], queryFn: fetchTodos });
  const [state, dispatch] = useReducer(reducer, { list: data ?? [], draft: '' });

  React.useEffect(() => {
    if (data) dispatch({ type: 'set', payload: data });
  }, [data]);

  const toggleMutation = useMutation({
  mutationFn: (id: number) => fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, { method: 'PATCH' }),
    onMutate: (id: number) => dispatch({ type: 'toggle', payload: id }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  const addTodo = () => {
    if (!state.draft.trim()) return;
    dispatch({ type: 'add', payload: state.draft.trim() });
  };

  if (isLoading) return <Text style={{ flex: 1 }}>Loading todos...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todos</Text>
      <View style={{ flexDirection: 'row', marginBottom: 8 }}>
        <TextInput
          style={styles.input}
          placeholder="New todo"
          value={state.draft}
          onChangeText={(t) => dispatch({ type: 'setDraft', payload: t })}
        />
        <Button title="Add" onPress={addTodo} />
      </View>
      <FlatList
        data={state.list}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={{ textDecorationLine: item.completed ? 'line-through' : 'none' }}>{item.title}</Text>
            <Button title={item.completed ? 'Undo' : 'Done'} onPress={() => toggleMutation.mutate(item.id)} />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', marginRight: 8, padding: 8, borderRadius: 6 },
  item: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' },
});

export default TodosManagerPage;
