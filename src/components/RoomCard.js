import { View, Text } from "react-native";
import { useRouter } from "expo-router";

export default function RoomCard({ item }) {
  const router = useRouter();

  return (
    <View style={{ padding: 16 }}>
      <Text>{item.name}</Text>
      <Text onPress={() => router.push(`/detail/${item.id}`)}>
        Lihat Detail
      </Text>
    </View>
  );
}
