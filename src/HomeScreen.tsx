import { useQuery } from "@tanstack/react-query";
import { ActivityIndicator, Button, Text, View } from "react-native";
import { usePostQuery } from "./usePostQuery";
import { useNavigation } from "@react-navigation/native";

function HomeScreen() {

  const {navigate} = useNavigation()

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Home Screen" onPress={() => navigate("Profile")} />
    </View>
  );
}

export default HomeScreen; 