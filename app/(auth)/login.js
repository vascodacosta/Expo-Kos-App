import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Gagal Login", "Email dan password wajib diisi");
      return;
    }

    // setelah login berhasil
    router.replace("/(tabs)");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F7FB", padding: 24 }}>
      <Image
        source={{ uri: "https://picsum.photos/400/250?2" }}
        style={{
          width: "100%",
          height: 180,
          borderRadius: 16,
          marginBottom: 24,
        }}
      />

      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 8 }}>
        Selamat Datang
      </Text>
      <Text style={{ color: "#666", marginBottom: 20 }}>
        Login untuk melanjutkan
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={inputStyle}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={inputStyle}
      />

      <TouchableOpacity style={primaryButton} onPress={handleLogin}>
        <Text
          style={{
            color: "#fff",
            fontWeight: "600",
            textAlign: "center",
          }}
        >
          Masuk
        </Text>
      </TouchableOpacity>

      {/* LINK KE REGISTER */}
      <TouchableOpacity
        onPress={() => router.push("/(auth)/register")}
        style={{ marginTop: 18 }}
      >
        <Text style={{ textAlign: "center", color: "#4F46E5" }}>
          Belum punya akun? Daftar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const inputStyle = {
  backgroundColor: "#fff",
  padding: 14,
  borderRadius: 10,
  marginBottom: 12,
};

const primaryButton = {
  backgroundColor: "#4F46E5",
  padding: 16,
  borderRadius: 12,
  marginTop: 10,
};
