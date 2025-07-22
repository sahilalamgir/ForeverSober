import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { useTabVisibility } from "@/contexts/TabVisibilityContext";

const CustomHapticTab = (props: any) => {
  return (
    <HapticTab
      {...props}
      onPress={(e: any) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        props.onPress?.(e);
      }}
    />
  );
};

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { isTabBarVisible } = useTabVisibility();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#3B82F6",
        tabBarInactiveTintColor: "#9CA3AF",
        headerShown: false,
        tabBarButton: CustomHapticTab,
        tabBarBackground: () => (
          <LinearGradient
            colors={[
              "#0A0F1C",
              "#0F172A", 
              "#1E293B",
              "#000000",
            ]}
            locations={[0, 0.3, 0.7, 1]}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            }}
          />
        ),
        tabBarStyle: {
          position: "absolute",
          backgroundColor: "transparent",
          borderTopWidth: 1,
          borderTopColor: "rgba(59, 130, 246, 0.2)",
          height: Platform.OS === "ios" ? 90 : 70,
          paddingTop: 6,
          paddingBottom: Platform.OS === "ios" ? 32 : 12,
          elevation: 0,
          display: isTabBarVisible ? "flex" : "none",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontFamily: "RethinkSans",
          marginTop: 1,
          fontWeight: "600",
        },
        tabBarIconStyle: {
          marginBottom: 1,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: "Tasks",
          tabBarIcon: ({ color }) => (
            <Ionicons name="checkmark-circle-outline" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: "Journal",
          tabBarIcon: ({ color }) => (
            <Ionicons name="journal" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="modules"
        options={{
          title: "Learn",
          tabBarIcon: ({ color }) => (
            <Ionicons name="school" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={26} color={color} />
          ),
        }}
      />

      {/* Hide the features group from tabs */}
      <Tabs.Screen
        name="(features)"
        options={{
          href: null, // This hides it from the tab bar
        }}
      />
    </Tabs>
  );
}
