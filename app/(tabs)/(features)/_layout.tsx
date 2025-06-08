import { Stack } from "expo-router";

export default function ProfileLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="interests" />
      <Stack.Screen name="recovery-settings" />
      <Stack.Screen name="personal-info" />
      <Stack.Screen name="emergency-contacts" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="privacy" />
    </Stack>
  );
}
