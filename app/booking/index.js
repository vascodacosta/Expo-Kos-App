import { View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";
import * as Linking from "expo-linking";

export default function Booking() {
  const { id } = useLocalSearchParams();

  const pesanWA = () => {
    const phone = "081288891355";
    const message = `Halo, saya tertarik memesan kos dengan ID ${id}`;
    const url = `https://wa.me/62${phone.substring(
      1
    )}?text=${encodeURIComponent(message)}`;

    Linking.openURL(url);
  };

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        Konfirmasi Pemesanan
      </Text>

      <Text style={{ color: "#555", marginBottom: 24 }}>
        Anda akan melanjutkan pemesanan kos ini melalui WhatsApp.
      </Text>

      <TouchableOpacity
        onPress={pesanWA}
        style={{
          backgroundColor: "#25D366",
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
          Lanjutkan ke WhatsApp
        </Text>
      </TouchableOpacity>
    </View>
  );
}
