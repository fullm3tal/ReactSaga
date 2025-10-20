/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { QueryClient, QueryClientProvider, useQueryClient } from '@tanstack/react-query';
import { Button, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import HomeScreen from './src/HomeScreen';
import ProfileScreen from './src/ProfileScreen';
import { useEffect, useRef, useState } from 'react';

function App() {

    const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 2,
        gcTime: 2,
        retry: false,
      },
      mutations: {
      }
    },
  }));
  // const queryClient = new QueryClient({
  //   defaultOptions: {
  //     queries: {
  //       staleTime: 0,
  //       gcTime: 2,
  //       retry: false,
  //     },
  //     mutations: {
  //     }
  //   },
  // })


  const ref = useRef(queryClient);
  console.log('Is same QueryClient?', ref.current === queryClient);
  ref.current = queryClient;
  const Stack = createStackNavigator();


  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </QueryClientProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={{ marginTop: 100 }} />
      <Button title={"Hello"} onPress={() => {
        console.log('Hello');
        console.log("World");
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
