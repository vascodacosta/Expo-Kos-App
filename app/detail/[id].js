import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { getKosById } from "../../src/services/kosService";

export default function Detail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [kos, setKos] = useState(null);

  useEffect(() => {
    getKosById(id).then(setKos);
  }, [id]);

  if (!kos) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Memuat data kos...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: "#fff" }}>
      <Image
        source={{
          uri:
            kos.image ||
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
        }}
        style={{ width: "100%", height: 220 }}
      />

      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: "700" }}>
          {kos.name}
        </Text>

        <Text
          style={{
            fontSize: 18,
            color: "#4F46E5",
            marginVertical: 8,
          }}
        >
          Rp {kos.price?.toLocaleString()}
        </Text>

        <Text style={{ color: "#555", lineHeight: 22 }}>
          {kos.description || "Kos nyaman, aman, dan strategis."}
        </Text>

        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/booking",
              params: { id: kos.id },
            })
          }
          style={{
            marginTop: 24,
            backgroundColor: "#4F46E5",
            padding: 16,
            borderRadius: 12,
          }}
        >
          <Text
            style={{
              color: "#fff",
              textAlign: "center",
              fontWeight: "600",
            }}
          >
            Pesan Kos
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
