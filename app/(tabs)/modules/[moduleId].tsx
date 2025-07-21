import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, router } from "expo-router";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { FloatingParticles } from "@/components/home/FloatingParticles";
import { getModuleById, ModuleSection } from "@/constants/modulesData";

const { width } = Dimensions.get("window");

export default function ModuleDetailScreen() {
  const { moduleId } = useLocalSearchParams();
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set());
  const [isModuleComplete, setIsModuleComplete] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const module = getModuleById(moduleId as string);

  // Load completion state from storage
  useEffect(() => {
    loadCompletionState();
  }, [moduleId]);

  const loadCompletionState = async () => {
    try {
      const moduleKey = `module_completion_${moduleId}`;
      const sectionsKey = `module_sections_${moduleId}`;
      
      const [moduleCompleteData, sectionsData] = await Promise.all([
        AsyncStorage.getItem(moduleKey),
        AsyncStorage.getItem(sectionsKey)
      ]);

      if (moduleCompleteData) {
        setIsModuleComplete(JSON.parse(moduleCompleteData));
      }

      if (sectionsData) {
        const sectionIds = JSON.parse(sectionsData);
        setCompletedSections(new Set(sectionIds));
      }
    } catch (error) {
      console.error('Error loading completion state:', error);
    }
  };

  const saveCompletionState = async (sections: Set<string>, moduleComplete: boolean) => {
    try {
      const moduleKey = `module_completion_${moduleId}`;
      const sectionsKey = `module_sections_${moduleId}`;
      
      await Promise.all([
        AsyncStorage.setItem(moduleKey, JSON.stringify(moduleComplete)),
        AsyncStorage.setItem(sectionsKey, JSON.stringify(Array.from(sections)))
      ]);
    } catch (error) {
      console.error('Error saving completion state:', error);
    }
  };

  // Separate useEffect for initial animations (run once)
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
  }, []); // Empty dependency array - run once only

  // Separate useEffect for progress animation (only when completedSections changes)
  useEffect(() => {
    if (module) {
      const progress = completedSections.size / module.sections.length;
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 500,
        useNativeDriver: false,
      }).start();
    }
  }, [completedSections, module, progressAnim]);

  if (!module) {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />
        <SafeAreaView style={styles.safeArea}>
          <ThemedText style={styles.errorText}>Module not found</ThemedText>
        </SafeAreaView>
      </ThemedView>
    );
  }

  const currentSection = module.sections[currentSectionIndex];
  const isLastSection = currentSectionIndex === module.sections.length - 1;
  const isFirstSection = currentSectionIndex === 0;

  const handleBackPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  // Optimize navigation handlers with useCallback
  const handleNextSection = useCallback(async () => {
    if (!isLastSection) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      
      // Mark current section as completed
      const newCompletedSections = new Set([...completedSections, currentSection.id]);
      setCompletedSections(newCompletedSections);
      setCurrentSectionIndex(prev => prev + 1);
      
      // Save completion state
      try {
        await saveCompletionState(newCompletedSections, false);
      } catch (error) {
        console.error('Error saving section completion:', error);
      }
    }
  }, [isLastSection, currentSection.id, completedSections, saveCompletionState]);

  const handlePreviousSection = useCallback(() => {
    if (!isFirstSection) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setCurrentSectionIndex(prev => prev - 1);
    }
  }, [isFirstSection]);

  const handleSectionSelect = useCallback((index: number) => {
    if (index !== currentSectionIndex) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setCurrentSectionIndex(index);
    }
  }, [currentSectionIndex]);

  const handleCompleteModule = useCallback(async () => {
    if (!module) return;

    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Mark current section as completed
      const newCompletedSections = new Set([...completedSections, currentSection.id]);
      setCompletedSections(newCompletedSections);
      
      // Mark module as complete
      setIsModuleComplete(true);
      
      // Save to storage
      await saveCompletionState(newCompletedSections, true);
      
      // Navigate back after a short delay
      setTimeout(() => {
        router.back();
      }, 1500);
      
    } catch (error) {
      console.error('Error completing module:', error);
    }
  }, [module, completedSections, currentSection?.id, saveCompletionState]);

  // Memoize the expensive markdown rendering
  const renderedContent = useMemo(() => {
    if (!currentSection?.content) return null;
    
    // Simple markdown parsing for basic formatting
    const lines = currentSection.content.split('\n');
    const elements: React.ReactNode[] = [];
    
    lines.forEach((line, index) => {
      if (line.trim() === '') {
        elements.push(<View key={index} style={{ height: 12 }} />);
      } else if (line.startsWith('## ')) {
        elements.push(
          <ThemedText key={index} style={styles.sectionHeader}>
            {line.replace('## ', '')}
          </ThemedText>
        );
      } else if (line.startsWith('**') && line.endsWith('**')) {
        elements.push(
          <ThemedText key={index} style={styles.boldText}>
            {line.replace(/\*\*/g, '')}
          </ThemedText>
        );
      } else if (line.startsWith('• ')) {
        elements.push(
          <View key={index} style={styles.bulletContainer}>
            <View style={styles.bulletPoint} />
            <ThemedText style={styles.bulletText}>
              {line.replace('• ', '')}
            </ThemedText>
          </View>
        );
      } else if (line.startsWith('*') && line.endsWith('*')) {
        elements.push(
          <ThemedText key={index} style={styles.italicText}>
            {line.replace(/\*/g, '')}
          </ThemedText>
        );
      } else if (line.trim()) {
        elements.push(
          <ThemedText key={index} style={styles.regularText}>
            {line}
          </ThemedText>
        );
      }
    });
    
    return elements;
  }, [currentSection?.content]); // Only re-render when section content changes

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
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBackPress}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <ThemedText style={styles.moduleTitle} numberOfLines={1}>
              {module.title}
            </ThemedText>
            <ThemedText style={styles.sectionCounter}>
              {currentSectionIndex + 1} of {module.sections.length}
            </ThemedText>
          </View>
        </View>


        {/* Section Navigation */}
        <ScrollView 
          horizontal
          style={styles.sectionNav}
          contentContainerStyle={styles.sectionNavContent}
          showsHorizontalScrollIndicator={false}
        >
          {module.sections.map((section, index) => (
            <TouchableOpacity
              key={section.id}
              style={[
                styles.sectionNavItem,
                index === currentSectionIndex && styles.sectionNavItemActive,
                completedSections.has(section.id) && styles.sectionNavItemCompleted,
              ]}
              onPress={() => handleSectionSelect(index)}
            >
              <ThemedText
                style={[
                  styles.sectionNavText,
                  index === currentSectionIndex && styles.sectionNavTextActive,
                  completedSections.has(section.id) && styles.sectionNavTextCompleted,
                ]}
                numberOfLines={1}
              >
                {section.title}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Content */}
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
            {/* Section Header */}
            <View style={styles.contentHeader}>
              <LinearGradient
                colors={[
                  `${module.color}15`,
                  `${module.color}08`,
                  `${module.color}03`,
                ]}
                style={styles.contentHeaderGradient}
              >
                <View style={styles.contentHeaderTop}>
                  <View style={[styles.sectionIcon, { backgroundColor: `${module.color}20` }]}>
                    <MaterialCommunityIcons name={module.icon as any} size={20} color={module.color} />
                  </View>
                  <View style={styles.sectionInfo}>
                    <ThemedText style={styles.sectionTitle}>{currentSection.title}</ThemedText>
                    <ThemedText style={styles.sectionDuration}>{currentSection.duration}</ThemedText>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Section Content */}
            <View style={styles.sectionContent}>
              {renderedContent}
            </View>

            {/* Navigation Buttons */}
            <View style={styles.navigationButtons}>
              {!isFirstSection && (
                <TouchableOpacity
                  style={[styles.navButton, styles.prevButton]}
                  onPress={handlePreviousSection}
                >
                  <MaterialCommunityIcons name="chevron-left" size={20} color="#9CA3AF" />
                  <ThemedText style={styles.navButtonText}>Previous</ThemedText>
                </TouchableOpacity>
              )}
              
              <View style={{ flex: 1 }} />
              
              {!isLastSection && (
                <TouchableOpacity
                  style={[styles.navButton, styles.nextButton]}
                  onPress={handleNextSection}
                >
                  <ThemedText style={styles.nextButtonText}>Continue</ThemedText>
                  <MaterialCommunityIcons name="chevron-right" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              )}
            </View>

            {/* Bottom Spacer */}
            <View style={styles.bottomSpacer} />
          </Animated.View>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  headerContent: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 2,
  },
  sectionCounter: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  progressContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  progressTrack: {
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 2,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: 4,
    backgroundColor: "#3B82F6",
    borderRadius: 2,
  },
  progressText: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  sectionNav: {
    paddingBottom: 12,
    maxHeight: 40,
  },
  sectionNavContent: {
    paddingHorizontal: 20,
    gap: 6,
    alignItems: "center",
  },
  sectionNavItem: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    minWidth: 40,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionNavItemActive: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  sectionNavItemCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    borderColor: "rgba(16, 185, 129, 0.4)",
  },
  sectionNavText: {
    fontSize: 9,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 12,
  },
  sectionNavTextActive: {
    color: "#60A5FA",
    fontWeight: "600",
  },
  sectionNavTextCompleted: {
    color: "#34D399",
    fontWeight: "600",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  content: {
    gap: 24,
  },
  contentHeader: {
    marginBottom: 8,
  },
  contentHeaderGradient: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  contentHeaderTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  sectionInfo: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 4,
  },
  sectionDuration: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  sectionContent: {
    gap: 12,
  },
  sectionHeader: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginTop: 8,
    marginBottom: 8,
  },
  boldText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 8,
  },
  regularText: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    fontWeight: "400",
    lineHeight: 22,
    marginBottom: 4,
  },
  italicText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "400",
    fontStyle: "italic",
    marginBottom: 4,
  },
  bulletContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
    paddingLeft: 8,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#3B82F6",
    marginTop: 8,
    marginRight: 12,
  },
  bulletText: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    fontWeight: "400",
    lineHeight: 22,
    flex: 1,
  },
  navigationButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 16,
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    gap: 8,
  },
  prevButton: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  nextButton: {
    backgroundColor: "#3B82F6",
  },
  completeButton: {
    backgroundColor: "#10B981",
  },
  navButtonText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  nextButtonText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
  },
  completeButtonText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
  },
  bottomSpacer: {
    height: 40,
  },
  errorText: {
    fontSize: 18,
    color: "#FFFFFF",
    textAlign: "center",
    marginTop: 100,
  },
});