import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* Splash: tidak perlu back */}
      <Stack.Screen
        name="splash"
        options={{ headerShown: false }}
      />

      {/* Auth: BOLEH back */}
      <Stack.Screen
        name="(auth)"
        options={{
          headerShown: true,
          headerTitle: "",
          headerBackTitleVisible: false,
        }}
      />

      {/* Tabs / Dashboard: TIDAK BOLEH back */}
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />

      {/* Booking: WAJIB back */}
      <Stack.Screen
        name="booking/index"
        options={{
          headerShown: true,
          title: "Booking",
        }}
      />

      {/* Detail: WAJIB back */}
      <Stack.Screen
        name="detail/[id]"
        options={{
          headerShown: true,
          title: "Detail",
        }}
      />
    </Stack>
  );
}
