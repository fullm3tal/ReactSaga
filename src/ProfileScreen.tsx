import { ActivityIndicator, Button, Text, View } from "react-native";
import { usePostQuery } from "./usePostQuery";
import { usePostMutation } from "./usePostMutation";


function ProfileScreen() {

  const { data, error, refetch, isSuccess, isFetching, baseRefetch } = usePostQuery();

  const { mutate, isPending, mutationData , mutationError} = usePostMutation();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {isFetching && <ActivityIndicator />}
      <Text>{JSON.stringify(data)}</Text>
      <Text>{JSON.stringify(error)}</Text>
      <Button title="Profile Screen" onPress={() => baseRefetch()} />

      {isPending && <ActivityIndicator />}
      <Text>{JSON.stringify(mutationData)}</Text>
      <Text>{JSON.stringify(mutationError)}</Text>
      <Button title="Profile Screen" onPress={() => mutate()} />
    </View>
  );
}

export default ProfileScreen; 