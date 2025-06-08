import React, { useState } from "react";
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
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/contexts/AuthContext";
import { FloatingParticles } from "@/components/home/FloatingParticles";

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
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [showStatsModal, setShowStatsModal] = useState(false);

  const handleSignOut = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      Alert.alert(
        "Sign Out",
        "Are you sure you want to sign out? Your progress will be saved.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Sign Out",
            style: "destructive",
            onPress: async () => {
              try {
                await signOut();
                router.replace("/(auth)/sign-up");
              } catch (error) {
                Alert.alert("Error", "Failed to sign out. Please try again.");
              }
            },
          },
        ]
      );
    } catch (error) {
      console.error("Error in sign out:", error);
    }
  };

  const handleManageInterests = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/interests");
  };

  const handleRecoverySettings = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/recovery-settings");
  };

  const handlePersonalInfo = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/personal-info");
  };

  const handlePrivacySettings = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/privacy");
  };

  const handleNotifications = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/notifications");
  };

  const handleEmergencyContacts = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/emergency-contacts");
  };

  const handleProgressStats = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowStatsModal(true);
  };

  const handleSupport = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert("Support & Help", "Need help? We're here for you 24/7.", [
      { text: "Contact Support", onPress: () => {} },
      { text: "Crisis Hotline", onPress: () => {} },
      { text: "Cancel", style: "cancel" },
    ]);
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

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "left", "right", "bottom"]}
      >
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
                  <ThemedText style={styles.userEmail}>
                    {user?.email}
                  </ThemedText>
                  <ThemedText style={styles.memberSince}>
                    Member since January 2024
                  </ThemedText>
                </View>
              </View>

              <TouchableOpacity
                style={styles.progressButton}
                onPress={handleProgressStats}
                activeOpacity={0.8}
              >
                <View style={styles.progressContent}>
                  <MaterialCommunityIcons
                    name="chart-line"
                    size={18}
                    color="#10B981"
                  />
                  <ThemedText style={styles.progressText}>
                    View Progress
                  </ThemedText>
                </View>
              </TouchableOpacity>
            </LinearGradient>
          </View>

          {/* Recovery Management Section */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>
              Recovery Management
            </ThemedText>

            <ProfileSection
              icon="brain"
              title="Manage Interests"
              description="Update your interests to get personalized daily tasks"
              onPress={handleManageInterests}
            />

            <ProfileSection
              icon="cog"
              title="Recovery Settings"
              description="Customize your recovery journey preferences"
              onPress={handleRecoverySettings}
            />

            <ProfileSection
              icon="phone-plus"
              title="Emergency Contacts"
              description="Set up your support network for crisis moments"
              onPress={handleEmergencyContacts}
            />
          </View>

          {/* Personal Settings Section */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>
              Personal Settings
            </ThemedText>

            <ProfileSection
              icon="account-edit"
              title="Personal Information"
              description="Update your profile and account details"
              onPress={handlePersonalInfo}
            />

            <ProfileSection
              icon="bell"
              title="Notifications"
              description="Manage reminders and motivational alerts"
              onPress={handleNotifications}
            />

            <ProfileSection
              icon="shield-lock"
              title="Privacy & Security"
              description="Control your data and privacy settings"
              onPress={handlePrivacySettings}
            />
          </View>

          {/* Support Section */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>Support & Help</ThemedText>

            <ProfileSection
              icon="help-circle"
              title="Help & Support"
              description="Get help or contact our support team"
              onPress={handleSupport}
            />

            <ProfileSection
              icon="information"
              title="About SOBR"
              description="Learn more about our mission and team"
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                Alert.alert(
                  "About SOBR",
                  "SOBR is a comprehensive recovery companion app designed to support individuals on their journey to sobriety. Our mission is to provide personalized tools, resources, and community support to help you build and maintain a healthy, sober lifestyle.\n\nVersion 1.0\nBuilt with ❤️ for recovery warriors",
                  [{ text: "Close" }]
                );
              }}
            />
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
    paddingVertical: 16,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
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
  },
  memberSince: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#6B7280",
  },
  progressButton: {
    alignSelf: "flex-end",
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
  },
  progressContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 6,
  },
  progressText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#10B981",
    fontWeight: "600",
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
});
