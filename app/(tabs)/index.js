import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { useEffect, useState } from "react";
import { subscribeKos } from "../../src/services/kosService";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
  const [kosList, setKosList] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsub = subscribeKos((data) => {
      console.log("DATA KOS DARI FIRESTORE:", data); // DEBUG WAJIB
      setKosList(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("token");
      router.replace("/(auth)/login");
    } catch (err) {
      console.log("Logout error:", err);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: "#f5f5f5" }}>
      <View style={{ padding: 20 }}>
        {/* HEADER */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 24, fontWeight: "700" }}>
            Daftar Kos
          </Text>

          <TouchableOpacity
            onPress={() =>
              Alert.alert("Logout", "Yakin ingin keluar?", [
                { text: "Batal", style: "cancel" },
                { text: "Logout", onPress: handleLogout },
              ])
            }
          >
            <Text style={{ color: "red", fontWeight: "600" }}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>

        {/* LOADING STATE */}
        {loading && (
          <Text style={{ textAlign: "center", marginTop: 40 }}>
            Memuat data kos...
          </Text>
        )}

        {/* EMPTY STATE */}
        {!loading && kosList.length === 0 && (
          <Text
            style={{
              textAlign: "center",
              marginTop: 40,
              color: "#666",
            }}
          >
            Kos belum tersedia
          </Text>
        )}

        {/* LIST KOS */}
        {kosList.map((kos) => (
          <TouchableOpacity
            key={kos.id}
            onPress={() => router.push(`/detail/${kos.id}`)}
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              marginBottom: 16,
              overflow: "hidden",
            }}
          >
            <Image
              source={{
                uri:
                  kos.image ||
                  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
              }}
              style={{ height: 150 }}
            />

            <View style={{ padding: 12 }}>
              <Text style={{ fontSize: 18, fontWeight: "600" }}>
                {kos.name || "Nama kos tidak tersedia"}
              </Text>

              <Text style={{ color: "#666", marginTop: 4 }}>
                Rp {kos.price ? kos.price.toLocaleString() : "-"}
              </Text>

              <Text
                style={{
                  marginTop: 10,
                  color: "#4F46E5",
                  fontWeight: "600",
                }}
              >
                Lihat Detail →
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
