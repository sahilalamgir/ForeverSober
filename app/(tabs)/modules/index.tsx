import React, { useRef, useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { FloatingParticles } from "@/components/home/FloatingParticles";
import { getAllModules, Module } from "@/constants/modulesData";

const MODULES = getAllModules();

export default function ModulesScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.stagger(100, [
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const handleModulePress = (moduleId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/modules/${moduleId}`);
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={["#0A0F1C", "#0F172A", "#1E293B", "#000000"]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <FloatingParticles />

      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right", "bottom"]}>
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerIcon}>
              <MaterialCommunityIcons name="school" size={28} color="#3B82F6" />
            </View>
            <View style={styles.headerText}>
              <ThemedText style={styles.title}>Learning Modules</ThemedText>
              <ThemedText style={styles.subtitle}>
                Evidence-based education for your recovery journey
              </ThemedText>
            </View>
          </View>
        </Animated.View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Stats Header */}
            <View style={styles.statsSection}>
              <LinearGradient
                colors={[
                  "rgba(255, 255, 255, 0.08)",
                  "rgba(59, 130, 246, 0.12)",
                  "rgba(255, 255, 255, 0.04)",
                ]}
                style={styles.statsCard}
              >
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <ThemedText style={styles.statNumber}>{MODULES.length}</ThemedText>
                    <ThemedText style={styles.statLabel}>Modules</ThemedText>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <ThemedText style={styles.statNumber}>10</ThemedText>
                    <ThemedText style={styles.statLabel}>Min Reading</ThemedText>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Modules List */}
            <View style={styles.modulesSection}>
              <ThemedText style={styles.sectionTitle}>Available Modules</ThemedText>
              
              {MODULES.map((module, index) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  onPress={() => handleModulePress(module.id)}
                  index={index}
                />
              ))}
            </View>

            {/* Bottom Spacer */}
            <View style={styles.bottomSpacer} />
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function ModuleCard({ module, onPress, index }: {
  module: Module;
  onPress: () => void;
  index: number;
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.timing(scaleAnim, {
      toValue: 0.96,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={styles.moduleCard}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={[
            `${module.color}15`,
            `${module.color}08`,
            `${module.color}03`,
          ]}
          style={styles.moduleCardGradient}
        >
          <View style={styles.moduleHeader}>
            <View style={[styles.moduleIcon, { backgroundColor: `${module.color}20` }]}>
              <MaterialCommunityIcons name={module.icon as any} size={24} color={module.color} />
            </View>
            <View style={styles.moduleHeaderText}>
              <View style={styles.moduleMetaRow}>
                <View style={[styles.categoryBadge, { backgroundColor: `${module.color}20` }]}>
                  <ThemedText style={[styles.categoryText, { color: module.color }]}>
                    {module.category}
                  </ThemedText>
                </View>
                <ThemedText style={styles.estimatedTime}>{module.estimatedTime}</ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.moduleContent}>
            <ThemedText style={styles.moduleTitle}>{module.title}</ThemedText>
            <ThemedText style={styles.moduleDescription}>{module.description}</ThemedText>
          </View>

          <View style={styles.moduleFooter}>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { backgroundColor: module.color, width: "0%" }]} />
              </View>
              <ThemedText style={styles.progressText}>Not Started</ThemedText>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.25)",
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    lineHeight: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  content: {
    gap: 24,
  },
  statsSection: {
    marginBottom: 8,
  },
  statsCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.15)",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "700",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    marginHorizontal: 16,
  },
  modulesSection: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 8,
  },
  moduleCard: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 12,
  },
  moduleCardGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
  },
  moduleHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
    gap: 12,
  },
  moduleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  moduleHeaderText: {
    flex: 1,
  },
  moduleMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  categoryText: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  estimatedTime: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  moduleContent: {
    marginBottom: 16,
  },
  moduleTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 8,
    lineHeight: 24,
  },
  moduleDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    fontWeight: "400",
    lineHeight: 20,
  },
  moduleFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  progressContainer: {
    flex: 1,
    marginRight: 12,
  },
  progressBar: {
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 2,
    marginBottom: 6,
    overflow: "hidden",
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  bottomSpacer: {
    height: 40,
  },
});