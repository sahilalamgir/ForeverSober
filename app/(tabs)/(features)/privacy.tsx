import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { FloatingParticles } from "@/components/home/FloatingParticles";

interface PrivacySetting {
  id: string;
  title: string;
  description: string;
  icon: string;
  enabled: boolean;
  category: string;
  locked?: boolean;
}

const DEFAULT_PRIVACY_SETTINGS: PrivacySetting[] = [
  {
    id: "dataEncryption",
    title: "Data Encryption",
    description: "All your data is encrypted end-to-end",
    icon: "shield-lock",
    enabled: true,
    category: "Data Security",
    locked: true,
  },
  {
    id: "progressTracking",
    title: "Progress Analytics",
    description: "Allow anonymous analytics to improve app features",
    icon: "chart-line",
    enabled: true,
    category: "Data Collection",
  },
  {
    id: "profileVisibility",
    title: "Profile Visibility",
    description: "Make your profile visible to other users",
    icon: "account-eye",
    enabled: false,
    category: "Profile & Social",
  },
  {
    id: "emergencySharing",
    title: "Emergency Data Sharing",
    description: "Share critical data with emergency contacts during crisis",
    icon: "share-variant",
    enabled: true,
    category: "Emergency Features",
  },
];

export default function PrivacyScreen() {
  const router = useRouter();
  const [settings, setSettings] = useState<PrivacySetting[]>(
    DEFAULT_PRIVACY_SETTINGS
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPrivacySettings();
  }, []);

  const loadPrivacySettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem("privacySettings");
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        const updatedSettings = DEFAULT_PRIVACY_SETTINGS.map(
          (defaultSetting) => {
            const saved = parsed.find((s: any) => s.id === defaultSetting.id);
            return saved
              ? { ...defaultSetting, enabled: saved.enabled }
              : defaultSetting;
          }
        );
        setSettings(updatedSettings);
      }
    } catch (error) {
      console.error("Error loading privacy settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const savePrivacySettings = async (updatedSettings: PrivacySetting[]) => {
    try {
      await AsyncStorage.setItem(
        "privacySettings",
        JSON.stringify(updatedSettings)
      );
    } catch (error) {
      console.error("Error saving privacy settings:", error);
    }
  };

  const handleToggleSetting = async (settingId: string) => {
    const setting = settings.find((s) => s.id === settingId);
    if (!setting || setting.locked) return;

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const updatedSettings = settings.map((s) =>
      s.id === settingId ? { ...s, enabled: !s.enabled } : s
    );

    setSettings(updatedSettings);
    await savePrivacySettings(updatedSettings);
  };

  const groupedSettings = settings.reduce((groups, setting) => {
    if (!groups[setting.category]) {
      groups[setting.category] = [];
    }
    groups[setting.category].push(setting);
    return groups;
  }, {} as Record<string, PrivacySetting[]>);

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.loadingContainer}>
          <ThemedText style={styles.loadingText}>
            Loading settings...
          </ThemedText>
        </View>
      </ThemedView>
    );
  }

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

      <FloatingParticles />

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "left", "right", "bottom"]}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push("/profile");
            }}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Privacy & Security</ThemedText>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Description */}
          <View style={styles.descriptionCard}>
            <LinearGradient
              colors={[
                "rgba(59, 130, 246, 0.15)",
                "rgba(99, 102, 241, 0.12)",
                "rgba(139, 92, 246, 0.1)",
              ]}
              style={styles.descriptionGradient}
            >
              <MaterialCommunityIcons
                name="shield-check"
                size={24}
                color="#3B82F6"
                style={styles.descriptionIcon}
              />
              <ThemedText style={styles.descriptionTitle}>
                Your Privacy Matters
              </ThemedText>
              <ThemedText style={styles.descriptionText}>
                Control how your data is used and shared. We're committed to
                protecting your privacy and recovery journey.
              </ThemedText>
            </LinearGradient>
          </View>

          {/* Privacy Settings Categories */}
          {Object.entries(groupedSettings).map(
            ([category, categorySettings]) => (
              <View key={category} style={styles.section}>
                <ThemedText style={styles.sectionHeader}>{category}</ThemedText>
                {categorySettings.map((setting) => (
                  <View key={setting.id} style={styles.privacyCard}>
                    <LinearGradient
                      colors={[
                        setting.enabled
                          ? "rgba(16, 185, 129, 0.15)"
                          : "rgba(255, 255, 255, 0.08)",
                        setting.enabled
                          ? "rgba(16, 185, 129, 0.08)"
                          : "rgba(255, 255, 255, 0.04)",
                      ]}
                      style={styles.privacyGradient}
                    >
                      <View style={styles.privacyContent}>
                        <View style={styles.privacyLeft}>
                          <View
                            style={[
                              styles.privacyIconContainer,
                              setting.enabled && styles.enabledIconContainer,
                            ]}
                          >
                            <MaterialCommunityIcons
                              name={setting.icon as any}
                              size={20}
                              color={setting.enabled ? "#10B981" : "#3B82F6"}
                            />
                          </View>
                          <View style={styles.privacyTextContainer}>
                            <View style={styles.privacyTitleRow}>
                              <ThemedText style={styles.privacyTitle}>
                                {setting.title}
                              </ThemedText>
                              {setting.locked && (
                                <MaterialCommunityIcons
                                  name="lock"
                                  size={14}
                                  color="#F59E0B"
                                />
                              )}
                            </View>
                            <ThemedText style={styles.privacyDescription}>
                              {setting.description}
                            </ThemedText>
                          </View>
                        </View>

                        <Switch
                          value={setting.enabled}
                          onValueChange={
                            setting.locked
                              ? undefined
                              : () => handleToggleSetting(setting.id)
                          }
                          trackColor={{ false: "#374151", true: "#10B981" }}
                          thumbColor={setting.enabled ? "#FFFFFF" : "#9CA3AF"}
                          ios_backgroundColor="#374151"
                          disabled={setting.locked}
                        />
                      </View>
                    </LinearGradient>
                  </View>
                ))}
              </View>
            )
          )}

          {/* Security Notice */}
          <View style={styles.securityCard}>
            <LinearGradient
              colors={["rgba(16, 185, 129, 0.1)", "rgba(16, 185, 129, 0.05)"]}
              style={styles.securityGradient}
            >
              <MaterialCommunityIcons
                name="shield-check"
                size={20}
                color="#10B981"
                style={styles.securityIcon}
              />
              <View style={styles.securityTextContainer}>
                <ThemedText style={styles.securityTitle}>
                  Secure by Design
                </ThemedText>
                <ThemedText style={styles.securityText}>
                  Your recovery data is encrypted, stored securely, and never
                  shared without your explicit consent. We follow
                  industry-standard security practices to protect your privacy.
                </ThemedText>
              </View>
            </LinearGradient>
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(59, 130, 246, 0.1)",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
    marginHorizontal: 16,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  descriptionCard: {
    marginBottom: 32,
    borderRadius: 20,
    overflow: "hidden",
  },
  descriptionGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    borderRadius: 20,
    alignItems: "center",
  },
  descriptionIcon: {
    marginBottom: 12,
  },
  descriptionTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  descriptionText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 20,
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 16,
    paddingLeft: 4,
  },
  privacyCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  privacyGradient: {
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
  },
  privacyContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  privacyLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 16,
  },
  privacyIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  enabledIconContainer: {
    backgroundColor: "rgba(16, 185, 129, 0.15)",
  },
  privacyTextContainer: {
    flex: 1,
  },
  privacyTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  privacyTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginRight: 8,
  },
  privacyDescription: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 18,
  },
  securityCard: {
    marginTop: 20,
    borderRadius: 16,
    overflow: "hidden",
  },
  securityGradient: {
    flexDirection: "row",
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
    borderRadius: 16,
    alignItems: "flex-start",
  },
  securityIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  securityTextContainer: {
    flex: 1,
  },
  securityTitle: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "600",
    marginBottom: 4,
  },
  securityText: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#10B981",
    lineHeight: 18,
  },
});
