import React from "react";
import {
  View,
  TouchableOpacity,
  Platform,
  ActionSheetIOS,
  Alert,
  StyleSheet,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useRouter } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";

interface WelcomeHeaderProps {
  userName?: string;
}

export const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({ userName }) => {
  const router = useRouter();
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      await AsyncStorage.removeItem("hasCompletedOnboarding");
      router.replace("/(auth)/sign-up");
    } catch (err) {
      console.error("Error signing out:", err);
      Alert.alert("Error", "Failed to sign out completely. Please try again.");
    }
  };

  const handleSettings = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: [
            "Cancel",
            "Sign Out",
            "Delete Account",
            "Privacy Policy",
            "Terms of Service",
          ],
          cancelButtonIndex: 0,
          destructiveButtonIndex: 2,
        },
        async (buttonIndex) => {
          switch (buttonIndex) {
            case 1:
              handleSignOut();
              break;
            case 2:
              Alert.alert(
                "Delete Account",
                "Are you sure you want to delete your account? This action cannot be undone.",
                [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                      try {
                        await signOut();
                        router.replace("/");
                      } catch (error) {
                        Alert.alert(
                          "Error",
                          "Failed to delete account. Please try again."
                        );
                      }
                    },
                  },
                ]
              );
              break;
            case 3:
              router.push("/(legal)/privacy-policy" as any);
              break;
            case 4:
              router.push("/(legal)/terms-of-service" as any);
              break;
          }
        }
      );
    } else {
      Alert.alert("Settings", "", [
        { text: "Sign Out", onPress: handleSignOut },
        {
          text: "Delete Account",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Delete Account",
              "Are you sure you want to delete your account? This action cannot be undone.",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Delete",
                  style: "destructive",
                  onPress: async () => {
                    try {
                      await signOut();
                      router.replace("/");
                    } catch (error) {
                      Alert.alert(
                        "Error",
                        "Failed to delete account. Please try again."
                      );
                    }
                  },
                },
              ]
            );
          },
        },
        {
          text: "Privacy Policy",
          onPress: () => router.push("/(legal)/privacy-policy" as any),
        },
        {
          text: "Terms of Service",
          onPress: () => router.push("/(legal)/terms-of-service" as any),
        },
        { text: "Cancel", style: "cancel" },
      ]);
    }
  };

  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <ThemedText style={styles.welcomeText}>Welcome back</ThemedText>
        <ThemedText style={styles.userText}>
          {userName || "Ready for freedom?"}
        </ThemedText>
      </View>
      <TouchableOpacity style={styles.settingsButton} onPress={handleSettings}>
        <MaterialCommunityIcons name="cog" size={24} color="#E5E7EB" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerLeft: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginBottom: 4,
    fontWeight: "500",
  },
  userText: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
});
