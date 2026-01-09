import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert("Gagal Mendaftar", "Semua field wajib diisi");
      return;
    }

    // simulasi register sukses
    Alert.alert(
      "Pendaftaran Berhasil",
      "Selamat, akun Anda berhasil dibuat"
    );

    // delay biar alert tampil dulu
    setTimeout(() => {
      router.replace("/(auth)/login");
    }, 500);
  };

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 20 }}>
        Daftar Akun
      </Text>

      <TextInput
        placeholder="Nama"
        value={name}
        onChangeText={setName}
        style={inputStyle}
      />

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

      <TouchableOpacity style={primaryButton} onPress={handleRegister}>
        <Text style={buttonText}>Daftar</Text>
      </TouchableOpacity>

      {/* LINK BALIK KE LOGIN (INI WAJIB ADA) */}
      <TouchableOpacity
        onPress={() => router.replace("/(auth)/login")}
        style={{ marginTop: 16 }}
      >
        <Text style={{ textAlign: "center", color: "#4F46E5" }}>
          Sudah punya akun? Login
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
  borderWidth: 1,
  borderColor: "#e5e7eb",
};

const primaryButton = {
  backgroundColor: "#4F46E5",
  padding: 16,
  borderRadius: 12,
  marginTop: 10,
};

const buttonText = {
  color: "#fff",
  textAlign: "center",
  fontWeight: "600",
};
