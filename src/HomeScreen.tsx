import { useQuery } from "@tanstack/react-query";
import { Button, Text, View } from "react-native";

function HomeScreen() {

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
      <Button title="Home Screen" onPress={() => refetch()} />
    </View>
  );
}

export default HomeScreen; 