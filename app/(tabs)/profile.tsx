import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/contexts/AuthContext";
import { FloatingParticles } from "@/components/home/FloatingParticles";
import { useAlert } from "@/components/AlertProvider";
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get("window");

interface ProfileSectionProps {
  icon: string;
  title: string;
  description: string;
  onPress: () => void;
  rightIcon?: string;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({
  icon,
  title,
  description,
  onPress,
  rightIcon = "chevron-right",
}) => {
  return (
    <TouchableOpacity
      style={styles.sectionCard}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={["rgba(255, 255, 255, 0.08)", "rgba(255, 255, 255, 0.04)"]}
        style={styles.sectionGradient}
      >
        <View style={styles.sectionContent}>
          <View style={styles.sectionLeft}>
            <View style={styles.sectionIconContainer}>
              <MaterialCommunityIcons
                name={icon as any}
                size={22}
                color="#3B82F6"
              />
            </View>
            <View style={styles.sectionTextContainer}>
              <ThemedText style={styles.sectionTitle}>{title}</ThemedText>
              <ThemedText style={styles.sectionDescription}>
                {description}
              </ThemedText>
            </View>
          </View>
          <MaterialCommunityIcons
            name={rightIcon as any}
            size={20}
            color="rgba(59, 130, 246, 0.6)"
          />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default function ProfileScreen() {
  const { user, signOut, deleteAccount } = useAuth();
  const { showAlert } = useAlert();
  const router = useRouter();
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [onboardingData, setOnboardingData] = useState<any>({});

  useEffect(() => {
    loadOnboardingData();
  }, []);

  // Refresh data when screen comes into focus (e.g., returning from edit screen)
  useFocusEffect(
    React.useCallback(() => {
      loadOnboardingData();
    }, [])
  );

  const loadOnboardingData = async () => {
    try {
      // Just load basic info, no complex formatting
      const data = await AsyncStorage.getItem('onboarding_data');
      if (data) {
        const parsedData = JSON.parse(data);
        setOnboardingData(parsedData);
      }
    } catch (error) {
      console.error('Error loading onboarding data:', error);
      setOnboardingData({});
    }
  };

  const handleSignOut = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      showAlert({
        title: "Sign Out",
        message: "Are you sure you want to sign out? Your progress will be saved.",
        type: "confirm",
        buttons: [
          { text: "Cancel", style: "cancel" },
          {
            text: "Sign Out",
            style: "destructive",
            onPress: async () => {
              try {
                await signOut();
                router.replace("/(auth)/sign-up");
              } catch (error) {
                showAlert({
                  title: "Error",
                  message: "Failed to sign out. Please try again.",
                  type: "error",
                  buttons: [{ text: "OK", style: "default" }],
                });
              }
            },
          },
        ],
      });
    } catch (error) {
      console.error("Error in sign out:", error);
    }
  };

  const handleManageInterests = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/(tabs)/(features)/edit-onboarding');
  };

  const handleSupport = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    showAlert({
      title: "Contact Support",
      message: "Please email getsobrapp@gmail.com to get in touch with our team.",
      type: "info",
      buttons: [
        { text: "OK", style: "default" },
      ],
    });
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.15)",
          "rgba(0, 0, 0, 0.95)",
          "rgba(59, 130, 246, 0.1)",
          "rgba(0, 0, 0, 1)",
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Floating particles */}
      <FloatingParticles />

      <SafeAreaView style={styles.safeArea} edges={["left", "right", "bottom"]}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <ThemedText style={styles.headerTitle}>Profile</ThemedText>
          </View>

          {/* User Info Card */}
          <View style={styles.userCard}>
            <LinearGradient
              colors={[
                "rgba(59, 130, 246, 0.15)",
                "rgba(99, 102, 241, 0.12)",
                "rgba(139, 92, 246, 0.1)",
              ]}
              style={styles.userCardGradient}
            >
              <View style={styles.userInfo}>
                <View style={styles.avatarContainer}>
                  {user?.avatar ? (
                    <View style={styles.avatar}>
                      {/* TODO: Add actual image component */}
                      <MaterialCommunityIcons
                        name="account"
                        size={40}
                        color="#3B82F6"
                      />
                    </View>
                  ) : (
                    <View style={styles.avatarPlaceholder}>
                      <MaterialCommunityIcons
                        name="account"
                        size={40}
                        color="#3B82F6"
                      />
                    </View>
                  )}
                </View>
                <View style={styles.userDetails}>
                  <ThemedText style={styles.userName}>
                    {user?.name || "Recovery Warrior"}
                  </ThemedText>
                  <ThemedText style={styles.userEmail} numberOfLines={1} ellipsizeMode="tail">
                    {user?.email}
                  </ThemedText>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Recovery Management Section */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>
              Recovery Management
            </ThemedText>

            <ProfileSection
              icon="account-edit"
              title="Edit Your Information"
              description="Update your onboarding details, interests, and personal data"
              onPress={handleManageInterests}
            />
          </View>

          {/* Support Section */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>Support & Help</ThemedText>

            <ProfileSection
              icon="help-circle"
              title="Contact Support"
              description="Get help from our support team"
              onPress={handleSupport}
            />

            <ProfileSection
              icon="information"
              title="About ForeverSober"
              description="Learn more about our mission and team"
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                showAlert({
                  title: "About ForeverSober",
                  message: "ForeverSober is a comprehensive recovery companion app designed to support individuals on their journey to sobriety. Our mission is to provide personalized tools, resources, and community support to help you build and maintain a healthy, sober lifestyle.\n\nVersion 1.0\nBuilt with ❤️ for recovery warriors",
                  type: "info",
                  buttons: [{ text: "Close", style: "default" }],
                });
              }}
            />
          </View>

          {/* Account Management Section */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>Account</ThemedText>

            <TouchableOpacity
              style={styles.deleteAccountButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                showAlert({
                  title: "Delete Account",
                  message: "Are you sure you want to permanently delete your account? This action cannot be undone and will remove all your data including journal entries, progress, and settings.",
                  type: "confirm",
                  buttons: [
                    { text: "Cancel", style: "cancel" },
                    {
                      text: "Delete Account",
                      style: "destructive",
                      onPress: async () => {
                        try {
                          await deleteAccount();
                          router.replace("/(auth)/sign-up");
                        } catch (error) {
                          showAlert({
                            title: "Error",
                            message: "Failed to delete account. Please try again or contact support.",
                            type: "error",
                            buttons: [{ text: "OK", style: "default" }],
                          });
                        }
                      },
                    },
                  ],
                });
              }}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["rgba(239, 68, 68, 0.15)", "rgba(220, 38, 38, 0.1)"]}
                style={styles.deleteAccountGradient}
              >
                <View style={styles.deleteAccountContent}>
                  <View style={styles.deleteAccountLeft}>
                    <View style={styles.deleteAccountIconContainer}>
                      <MaterialCommunityIcons
                        name="account-remove"
                        size={22}
                        color="#EF4444"
                      />
                    </View>
                    <View style={styles.deleteAccountTextContainer}>
                      <ThemedText style={styles.deleteAccountTitle}>
                        Delete Account
                      </ThemedText>
                      <ThemedText style={styles.deleteAccountDescription}>
                        Permanently delete your account and data
                      </ThemedText>
                    </View>
                  </View>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={20}
                    color="rgba(239, 68, 68, 0.6)"
                  />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Sign Out Button */}
          <View style={styles.signOutContainer}>
            <TouchableOpacity
              style={styles.signOutButton}
              onPress={handleSignOut}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["rgba(239, 68, 68, 0.9)", "rgba(220, 38, 38, 0.9)"]}
                style={styles.signOutGradient}
              >
                <MaterialCommunityIcons
                  name="logout"
                  size={18}
                  color="#FFFFFF"
                />
                <ThemedText style={styles.signOutText}>Sign Out</ThemedText>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: "center",
    marginTop: 50,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    letterSpacing: 0.5,
    textAlign: "center",
  },
  userCard: {
    marginBottom: 32,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  userCardGradient: {
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    borderRadius: 24,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#3B82F6",
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.5)",
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginBottom: 2,
    flexShrink: 1,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 16,
    paddingLeft: 4,
  },
  sectionCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  sectionGradient: {
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
  },
  sectionContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  sectionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  sectionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  sectionTextContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 2,
  },
  sectionDescription: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 18,
  },
  signOutContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  signOutButton: {
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  signOutGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 8,
  },
  signOutText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
  },
  deleteAccountButton: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  deleteAccountGradient: {
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.2)",
    borderRadius: 16,
  },
  deleteAccountContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  deleteAccountLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  deleteAccountIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  deleteAccountTextContainer: {
    flex: 1,
  },
  deleteAccountTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 2,
  },
  deleteAccountDescription: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 18,
  },
});
