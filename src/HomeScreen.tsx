import { useNavigation } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { Button, Text, View } from "react-native";

function HomeScreen() {

  const {navigate} = useNavigation() as any;
    const {data, isLoading, error, refetch}= useQuery({
    queryKey: ['post'],
    queryFn: async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        return res.json();
    }
 })
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Text>{JSON.stringify(data)}</Text>
        <View style={{marginTop: 10}}/>
      <Button title="Home Screen" onPress={() => refetch()} />
        <View style={{marginTop: 10}}/>
          <Button title="Go to Profile" onPress={() => navigate('Profile')} />
    </View>
  );
}

export default HomeScreen; 