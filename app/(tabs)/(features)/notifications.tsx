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

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  icon: string;
  enabled: boolean;
  category: string;
}

const DEFAULT_NOTIFICATIONS: NotificationSetting[] = [
  // Recovery Reminders
  {
    id: "dailyCheckIn",
    title: "Daily Check-ins",
    description: "Gentle reminders to log your mood and progress",
    icon: "heart-pulse",
    enabled: true,
    category: "Recovery Reminders",
  },
  {
    id: "medicationReminders",
    title: "Medication Reminders",
    description: "Never miss your prescribed medications",
    icon: "pill",
    enabled: false,
    category: "Recovery Reminders",
  },
  {
    id: "exerciseReminders",
    title: "Exercise Reminders",
    description: "Stay active with personalized workout reminders",
    icon: "run",
    enabled: true,
    category: "Recovery Reminders",
  },
  {
    id: "mealReminders",
    title: "Meal Reminders",
    description: "Maintain healthy eating habits",
    icon: "food-apple",
    enabled: false,
    category: "Recovery Reminders",
  },

  // Motivational
  {
    id: "dailyQuotes",
    title: "Daily Motivation",
    description: "Inspiring quotes and affirmations",
    icon: "format-quote-close",
    enabled: true,
    category: "Motivational",
  },
  {
    id: "milestoneAlerts",
    title: "Milestone Celebrations",
    description: "Celebrate your recovery achievements",
    icon: "trophy",
    enabled: true,
    category: "Motivational",
  },
  {
    id: "encouragementMessages",
    title: "Encouragement Messages",
    description: "Supportive messages during difficult times",
    icon: "heart",
    enabled: true,
    category: "Motivational",
  },

  // Social & Support
  {
    id: "communityUpdates",
    title: "Community Updates",
    description: "New posts and activities in recovery groups",
    icon: "account-group",
    enabled: false,
    category: "Social & Support",
  },
  {
    id: "supportMessages",
    title: "Support Messages",
    description: "Messages from your support network",
    icon: "message-text",
    enabled: true,
    category: "Social & Support",
  },

  // Emergency & Crisis
  {
    id: "crisisAlerts",
    title: "Crisis Support",
    description: "Quick access alerts during crisis moments",
    icon: "shield-alert",
    enabled: true,
    category: "Emergency & Crisis",
  },
  {
    id: "emergencyContacts",
    title: "Emergency Contact Alerts",
    description: "Notifications sent to your emergency contacts",
    icon: "phone-alert",
    enabled: false,
    category: "Emergency & Crisis",
  },
];

interface NotificationCardProps {
  notification: NotificationSetting;
  onToggle: () => void;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onToggle,
}) => {
  return (
    <View style={styles.notificationCard}>
      <LinearGradient
        colors={[
          notification.enabled
            ? "rgba(16, 185, 129, 0.15)"
            : "rgba(255, 255, 255, 0.08)",
          notification.enabled
            ? "rgba(16, 185, 129, 0.08)"
            : "rgba(255, 255, 255, 0.04)",
        ]}
        style={styles.notificationGradient}
      >
        <View style={styles.notificationContent}>
          <View style={styles.notificationLeft}>
            <View
              style={[
                styles.notificationIconContainer,
                notification.enabled && styles.enabledIconContainer,
              ]}
            >
              <MaterialCommunityIcons
                name={notification.icon as any}
                size={20}
                color={notification.enabled ? "#10B981" : "#3B82F6"}
              />
            </View>
            <View style={styles.notificationTextContainer}>
              <ThemedText style={styles.notificationTitle}>
                {notification.title}
              </ThemedText>
              <ThemedText style={styles.notificationDescription}>
                {notification.description}
              </ThemedText>
            </View>
          </View>

          <Switch
            value={notification.enabled}
            onValueChange={onToggle}
            trackColor={{ false: "#374151", true: "#10B981" }}
            thumbColor={notification.enabled ? "#FFFFFF" : "#9CA3AF"}
            ios_backgroundColor="#374151"
          />
        </View>
      </LinearGradient>
    </View>
  );
};

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<NotificationSetting[]>(
    DEFAULT_NOTIFICATIONS
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadNotificationSettings();
  }, []);

  const loadNotificationSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem("notificationSettings");
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        const updatedSettings = DEFAULT_NOTIFICATIONS.map((defaultSetting) => {
          const saved = parsed.find((s: any) => s.id === defaultSetting.id);
          return saved
            ? { ...defaultSetting, enabled: saved.enabled }
            : defaultSetting;
        });
        setNotifications(updatedSettings);
      }
    } catch (error) {
      console.error("Error loading notification settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveNotificationSettings = async (
    updatedSettings: NotificationSetting[]
  ) => {
    try {
      await AsyncStorage.setItem(
        "notificationSettings",
        JSON.stringify(updatedSettings)
      );
    } catch (error) {
      console.error("Error saving notification settings:", error);
    }
  };

  const handleToggleNotification = async (notificationId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const updatedNotifications = notifications.map((notification) =>
      notification.id === notificationId
        ? { ...notification, enabled: !notification.enabled }
        : notification
    );

    setNotifications(updatedNotifications);
    await saveNotificationSettings(updatedNotifications);
  };

  const handleEnableAll = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const updatedNotifications = notifications.map((notification) => ({
      ...notification,
      enabled: true,
    }));

    setNotifications(updatedNotifications);
    await saveNotificationSettings(updatedNotifications);
  };

  const handleDisableAll = async () => {
    Alert.alert(
      "Disable All Notifications",
      "Are you sure you want to disable all notifications? This may affect your recovery support.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Disable All",
          style: "destructive",
          onPress: async () => {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

            const updatedNotifications = notifications.map((notification) => ({
              ...notification,
              enabled: false,
            }));

            setNotifications(updatedNotifications);
            await saveNotificationSettings(updatedNotifications);
          },
        },
      ]
    );
  };

  const groupedNotifications = notifications.reduce((groups, notification) => {
    if (!groups[notification.category]) {
      groups[notification.category] = [];
    }
    groups[notification.category].push(notification);
    return groups;
  }, {} as Record<string, NotificationSetting[]>);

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
          <ThemedText style={styles.headerTitle}>Notifications</ThemedText>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerActionButton}
              onPress={handleEnableAll}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name="check-all"
                size={20}
                color="#10B981"
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerActionButton}
              onPress={handleDisableAll}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name="close-circle"
                size={20}
                color="#EF4444"
              />
            </TouchableOpacity>
          </View>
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
                name="bell-ring"
                size={24}
                color="#3B82F6"
                style={styles.descriptionIcon}
              />
              <ThemedText style={styles.descriptionTitle}>
                Stay Connected to Your Recovery
              </ThemedText>
              <ThemedText style={styles.descriptionText}>
                Customize your notifications to get the right support at the
                right time. We'll help keep you motivated and on track.
              </ThemedText>
            </LinearGradient>
          </View>

          {/* Notification Categories */}
          {Object.entries(groupedNotifications).map(
            ([category, categoryNotifications]) => (
              <View key={category} style={styles.section}>
                <ThemedText style={styles.sectionHeader}>{category}</ThemedText>
                {categoryNotifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                    onToggle={() => handleToggleNotification(notification.id)}
                  />
                ))}
              </View>
            )
          )}

          {/* Important Notice */}
          <View style={styles.noticeCard}>
            <LinearGradient
              colors={["rgba(239, 68, 68, 0.1)", "rgba(239, 68, 68, 0.05)"]}
              style={styles.noticeGradient}
            >
              <MaterialCommunityIcons
                name="information"
                size={20}
                color="#EF4444"
                style={styles.noticeIcon}
              />
              <ThemedText style={styles.noticeText}>
                Crisis support notifications cannot be disabled for your safety.
                You'll always have quick access to emergency support when
                needed.
              </ThemedText>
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
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  headerActionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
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
  notificationCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  notificationGradient: {
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
  },
  notificationContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  notificationLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 16,
  },
  notificationIconContainer: {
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
  notificationTextContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 2,
  },
  notificationDescription: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 18,
  },
  noticeCard: {
    marginTop: 20,
    borderRadius: 16,
    overflow: "hidden",
  },
  noticeGradient: {
    flexDirection: "row",
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.2)",
    borderRadius: 16,
    alignItems: "flex-start",
  },
  noticeIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  noticeText: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#EF4444",
    flex: 1,
    lineHeight: 18,
  },
});
