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

interface RecoverySetting {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: "toggle" | "select" | "range";
  value: any;
  options?: string[];
  min?: number;
  max?: number;
}

const DEFAULT_SETTINGS: RecoverySetting[] = [
  {
    id: "dailyReminders",
    title: "Daily Reminders",
    description: "Get gentle reminders throughout the day",
    icon: "bell-ring",
    type: "toggle",
    value: true,
  },
  {
    id: "motivationalQuotes",
    title: "Motivational Quotes",
    description: "Receive inspiring messages daily",
    icon: "format-quote-close",
    type: "toggle",
    value: true,
  },
  {
    id: "progressTracking",
    title: "Progress Tracking",
    description: "Automatically track your recovery milestones",
    icon: "chart-line",
    type: "toggle",
    value: true,
  },
  {
    id: "moodTracking",
    title: "Mood Check-ins",
    description: "Regular prompts to log your emotional state",
    icon: "emoticon-happy",
    type: "toggle",
    value: false,
  },
  {
    id: "reminderFrequency",
    title: "Reminder Frequency",
    description: "How often you'd like to receive reminders",
    icon: "clock",
    type: "select",
    value: "moderate",
    options: ["minimal", "moderate", "frequent"],
  },
  {
    id: "crisisSupport",
    title: "Crisis Support Access",
    description: "Quick access to emergency support features",
    icon: "shield-alert",
    type: "toggle",
    value: true,
  },
  {
    id: "anonymousMode",
    title: "Anonymous Mode",
    description: "Hide personal details in community features",
    icon: "incognito",
    type: "toggle",
    value: false,
  },
  {
    id: "goalDifficulty",
    title: "Daily Goal Difficulty",
    description: "Set the challenge level for your daily tasks",
    icon: "target",
    type: "select",
    value: "balanced",
    options: ["easy", "balanced", "challenging"],
  },
];

interface SettingSectionProps {
  icon: string;
  title: string;
  description: string;
  type: "toggle" | "select" | "range";
  value: any;
  options?: string[];
  onToggle?: () => void;
  onSelect?: (value: string) => void;
}

const SettingSection: React.FC<SettingSectionProps> = ({
  icon,
  title,
  description,
  type,
  value,
  options,
  onToggle,
  onSelect,
}) => {
  return (
    <View style={styles.settingCard}>
      <LinearGradient
        colors={["rgba(255, 255, 255, 0.08)", "rgba(255, 255, 255, 0.04)"]}
        style={styles.settingGradient}
      >
        <View style={styles.settingContent}>
          <View style={styles.settingLeft}>
            <View style={styles.settingIconContainer}>
              <MaterialCommunityIcons
                name={icon as any}
                size={22}
                color="#3B82F6"
              />
            </View>
            <View style={styles.settingTextContainer}>
              <ThemedText style={styles.settingTitle}>{title}</ThemedText>
              <ThemedText style={styles.settingDescription}>
                {description}
              </ThemedText>
            </View>
          </View>

          {type === "toggle" && (
            <Switch
              value={value}
              onValueChange={onToggle}
              trackColor={{ false: "#374151", true: "#3B82F6" }}
              thumbColor={value ? "#FFFFFF" : "#9CA3AF"}
              ios_backgroundColor="#374151"
            />
          )}

          {type === "select" && (
            <TouchableOpacity
              style={styles.selectButton}
              onPress={() => {
                if (options && onSelect) {
                  Alert.alert(
                    title,
                    "Choose your preference:",
                    options.map((option) => ({
                      text: option.charAt(0).toUpperCase() + option.slice(1),
                      onPress: () => onSelect(option),
                    }))
                  );
                }
              }}
              activeOpacity={0.7}
            >
              <ThemedText style={styles.selectValue}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </ThemedText>
              <MaterialCommunityIcons
                name="chevron-down"
                size={18}
                color="#9CA3AF"
              />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>
    </View>
  );
};

export default function RecoverySettingsScreen() {
  const router = useRouter();
  const [settings, setSettings] = useState<RecoverySetting[]>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem("recoverySettings");
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        const updatedSettings = DEFAULT_SETTINGS.map((defaultSetting) => {
          const saved = parsed.find((s: any) => s.id === defaultSetting.id);
          return saved
            ? { ...defaultSetting, value: saved.value }
            : defaultSetting;
        });
        setSettings(updatedSettings);
      }
    } catch (error) {
      console.error("Error loading settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveSettings = async (updatedSettings: RecoverySetting[]) => {
    try {
      await AsyncStorage.setItem(
        "recoverySettings",
        JSON.stringify(updatedSettings)
      );
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  const handleToggleSetting = async (settingId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const updatedSettings = settings.map((setting) =>
      setting.id === settingId ? { ...setting, value: !setting.value } : setting
    );

    setSettings(updatedSettings);
    await saveSettings(updatedSettings);
  };

  const handleSelectSetting = async (settingId: string, value: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const updatedSettings = settings.map((setting) =>
      setting.id === settingId ? { ...setting, value } : setting
    );

    setSettings(updatedSettings);
    await saveSettings(updatedSettings);
  };

  const handleResetToDefaults = () => {
    Alert.alert(
      "Reset Settings",
      "Are you sure you want to reset all recovery settings to their default values?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setSettings(DEFAULT_SETTINGS);
            await saveSettings(DEFAULT_SETTINGS);
          },
        },
      ]
    );
  };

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
          <ThemedText style={styles.headerTitle}>Recovery Settings</ThemedText>
          <TouchableOpacity
            style={styles.resetButton}
            onPress={handleResetToDefaults}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="restore" size={20} color="#9CA3AF" />
          </TouchableOpacity>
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
                name="cog"
                size={24}
                color="#3B82F6"
                style={styles.descriptionIcon}
              />
              <ThemedText style={styles.descriptionTitle}>
                Customize Your Recovery Journey
              </ThemedText>
              <ThemedText style={styles.descriptionText}>
                Personalize how SOBR supports your recovery with these settings.
                Adjust reminders, tracking preferences, and support features to
                match your needs.
              </ThemedText>
            </LinearGradient>
          </View>

          {/* General Settings */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>
              General Settings
            </ThemedText>
            {settings
              .filter((s) =>
                [
                  "dailyReminders",
                  "motivationalQuotes",
                  "progressTracking",
                ].includes(s.id)
              )
              .map((setting) => (
                <SettingSection
                  key={setting.id}
                  icon={setting.icon}
                  title={setting.title}
                  description={setting.description}
                  type={setting.type}
                  value={setting.value}
                  options={setting.options}
                  onToggle={() => handleToggleSetting(setting.id)}
                  onSelect={(value) => handleSelectSetting(setting.id, value)}
                />
              ))}
          </View>

          {/* Tracking & Monitoring */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>
              Tracking & Monitoring
            </ThemedText>
            {settings
              .filter((s) =>
                [
                  "moodTracking",
                  "reminderFrequency",
                  "goalDifficulty",
                ].includes(s.id)
              )
              .map((setting) => (
                <SettingSection
                  key={setting.id}
                  icon={setting.icon}
                  title={setting.title}
                  description={setting.description}
                  type={setting.type}
                  value={setting.value}
                  options={setting.options}
                  onToggle={() => handleToggleSetting(setting.id)}
                  onSelect={(value) => handleSelectSetting(setting.id, value)}
                />
              ))}
          </View>

          {/* Privacy & Support */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>
              Privacy & Support
            </ThemedText>
            {settings
              .filter((s) => ["crisisSupport", "anonymousMode"].includes(s.id))
              .map((setting) => (
                <SettingSection
                  key={setting.id}
                  icon={setting.icon}
                  title={setting.title}
                  description={setting.description}
                  type={setting.type}
                  value={setting.value}
                  options={setting.options}
                  onToggle={() => handleToggleSetting(setting.id)}
                  onSelect={(value) => handleSelectSetting(setting.id, value)}
                />
              ))}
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
  resetButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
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
  settingCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  settingGradient: {
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
  },
  settingContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 16,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 18,
  },
  selectButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  selectValue: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    marginRight: 6,
  },
});
