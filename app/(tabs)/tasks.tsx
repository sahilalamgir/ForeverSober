import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  ScrollView,
  Alert,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/contexts/AuthContext";
import { useTabVisibility } from "@/contexts/TabVisibilityContext";
import { useTaskGeneration } from "@/hooks/useTaskGeneration";
import { useAlert } from "@/components/AlertProvider";

// Import modular components
import TaskHeader from "@/components/tasks/TaskHeader";
import WelcomeScreen from "@/components/tasks/WelcomeScreen";
import ProgressBar from "@/components/tasks/ProgressBar";
import TasksList from "@/components/tasks/TasksList";
import CountdownTimer from "@/components/tasks/CountdownTimer";
import TaskHistoryModal from "@/components/tasks/TaskHistoryModal";
import FloatingParticles from "@/components/tasks/FloatingParticles";
import { OttoModal } from "@/components/OttoModal";

const { height, width } = Dimensions.get("window");

interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  icon: string;
}

// Sample tasks based on different interests/categories
const TASK_CATEGORIES = {
  fitness: [
    {
      title: "Morning Workout",
      description: "20-minute bodyweight exercise routine",
      icon: "dumbbell",
    },
    {
      title: "Go for a Run",
      description: "30-minute jog around your neighborhood",
      icon: "run",
    },
    {
      title: "Stretch Session",
      description: "15-minute flexibility and mobility routine",
      icon: "human-handsup",
    },
    {
      title: "Yoga Practice",
      description: "25-minute mindful yoga flow",
      icon: "meditation",
    },
    {
      title: "Strength Training",
      description: "Focus on building muscle with resistance exercises",
      icon: "weight-lifter",
    },
    {
      title: "Sport Activity",
      description: "Play your favorite sport or try a new one",
      icon: "soccer",
    },
  ],
  nutrition: [
    {
      title: "Prepare Healthy Breakfast",
      description: "Make a nutritious meal with protein and vegetables",
      icon: "food-apple",
    },
    {
      title: "Drink Water",
      description: "Consume 2 liters of water throughout the day",
      icon: "cup-water",
    },
    {
      title: "Meal Prep",
      description: "Prepare healthy snacks for tomorrow",
      icon: "food-variant",
    },
    {
      title: "Try a Healthy Recipe",
      description: "Cook a new nutritious dish",
      icon: "chef-hat",
    },
    {
      title: "Plan Weekly Meals",
      description: "Create a healthy meal plan for the week",
      icon: "calendar",
    },
  ],
  mindfulness: [
    {
      title: "Morning Meditation",
      description: "10-minute mindfulness practice",
      icon: "meditation",
    },
    {
      title: "Gratitude Journal",
      description: "Write down 3 things you're grateful for",
      icon: "notebook",
    },
    {
      title: "Deep Breathing",
      description: "5-minute breathing exercise",
      icon: "lungs",
    },
    {
      title: "Digital Detox",
      description: "1-hour break from social media",
      icon: "cellphone-off",
    },
    {
      title: "Body Scan Meditation",
      description: "Practice mindful awareness of your body",
      icon: "human-handsup",
    },
    {
      title: "Spiritual Reflection",
      description: "Spend time in quiet contemplation or prayer",
      icon: "star-circle",
    },
  ],
  learning: [
    {
      title: "Read 20 Pages",
      description: "Continue reading your current book",
      icon: "book-open-page-variant",
    },
    {
      title: "Learn Something New",
      description: "Spend 30 minutes on a skill you want to develop",
      icon: "school",
    },
    {
      title: "Practice a Language",
      description: "15-minute language learning session",
      icon: "translate",
    },
    {
      title: "Watch Educational Content",
      description: "Learn from a documentary or educational video",
      icon: "play-circle",
    },
    {
      title: "Technology Learning",
      description: "Practice coding or learn about new digital tools",
      icon: "laptop",
    },
    {
      title: "Skill Practice",
      description: "Work on developing a professional or personal skill",
      icon: "certificate",
    },
  ],
  social: [
    {
      title: "Call a Friend",
      description: "Reach out to someone you haven't spoken to in a while",
      icon: "phone",
    },
    {
      title: "Family Time",
      description: "Spend quality time with family members",
      icon: "account-group",
    },
    {
      title: "Volunteer Activity",
      description: "Help others in your community",
      icon: "hand-heart",
    },
    {
      title: "Social Activity",
      description: "Engage in a social hobby or group activity",
      icon: "account-multiple",
    },
    {
      title: "Network Building",
      description: "Connect with professionals in your field",
      icon: "briefcase",
    },
    {
      title: "Community Event",
      description: "Attend a local community gathering or event",
      icon: "calendar-account",
    },
  ],
  creativity: [
    {
      title: "Creative Expression",
      description: "Spend time on art, drawing, or painting",
      icon: "palette",
    },
    {
      title: "Photography Walk",
      description: "Take photos of interesting things around you",
      icon: "camera",
    },
    {
      title: "Write in Journal",
      description: "Reflect on your day and thoughts through writing",
      icon: "pencil",
    },
    {
      title: "Music Practice",
      description: "Play an instrument or listen to inspiring music",
      icon: "music",
    },
    {
      title: "Creative Writing",
      description: "Write poetry, stories, or personal reflections",
      icon: "book-edit",
    },
    {
      title: "Arts & Crafts",
      description: "Work on a creative project or craft",
      icon: "brush",
    },
  ],
  nature: [
    {
      title: "Nature Walk",
      description: "Take a peaceful walk outdoors",
      icon: "pine-tree",
    },
    {
      title: "Gardening",
      description: "Tend to plants or start a small garden",
      icon: "flower",
    },
    {
      title: "Hiking Adventure",
      description: "Explore a hiking trail or natural area",
      icon: "hiking",
    },
    {
      title: "Outdoor Photography",
      description: "Capture the beauty of nature through photos",
      icon: "camera-iris",
    },
    {
      title: "Sunrise/Sunset",
      description: "Watch and appreciate a sunrise or sunset",
      icon: "weather-sunset",
    },
  ],
  selfcare: [
    {
      title: "Self-Care Routine",
      description: "Practice personal wellness and self-compassion",
      icon: "heart",
    },
    {
      title: "Relaxation Time",
      description: "Take time to rest and recharge",
      icon: "sleep",
    },
    {
      title: "Personal Grooming",
      description: "Take care of your appearance and hygiene",
      icon: "human-male-female",
    },
    {
      title: "Mental Health Check",
      description: "Reflect on your emotional well-being",
      icon: "brain",
    },
    {
      title: "Positive Affirmations",
      description: "Practice self-love with encouraging words",
      icon: "heart-multiple",
    },
  ],
};

export default function TasksScreen() {
  const { user } = useAuth();
  const { setTabBarVisible } = useTabVisibility();
  const { generateAITasks, isGenerating, error: aiError, errorType, generationsRemaining } = useTaskGeneration();
  const { showAlert, hideAlert } = useAlert();

  const [todayTasks, setTodayTasks] = useState<Task[]>([]);
  const [hasGeneratedToday, setHasGeneratedToday] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isGeneratingTasks, setIsGeneratingTasks] = useState(false);
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);
  const [showCompleted, setShowCompleted] = useState(false);
  const [historicalTasks, setHistoricalTasks] = useState<{
    [key: string]: Task[];
  }>({});
  const [showHistory, setShowHistory] = useState(false);
  const [showTaskCompletionModal, setShowTaskCompletionModal] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnimation = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const loadingPulse = useRef(new Animated.Value(1)).current;
  
  // Loading dots animations
  const dot1Anim = useRef(new Animated.Value(0)).current;
  const dot2Anim = useRef(new Animated.Value(0)).current;
  const dot3Anim = useRef(new Animated.Value(0)).current;

  const today = new Date().toDateString();

  // Status messages for task generation
  const statusMessages = [
    "Analyzing your preferences...",
    "Personalizing your recovery journey...",
    "Creating meaningful tasks...",
    "Tailoring to your goals...",
    "Almost ready...",
  ];

  useEffect(() => {
    checkTodayGeneration();
    loadHistoricalTasks();

    // Animate entrance
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Loading pulse animation
    if (isLoading || isGenerating || isGeneratingTasks) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(loadingPulse, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(loadingPulse, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Animated loading dots
      const animateDots = () => {
        Animated.loop(
          Animated.sequence([
            Animated.timing(dot1Anim, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.timing(dot2Anim, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.timing(dot3Anim, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.parallel([
              Animated.timing(dot1Anim, {
                toValue: 0,
                duration: 400,
                useNativeDriver: true,
              }),
              Animated.timing(dot2Anim, {
                toValue: 0,
                duration: 400,
                useNativeDriver: true,
              }),
              Animated.timing(dot3Anim, {
                toValue: 0,
                duration: 400,
                useNativeDriver: true,
              }),
            ]),
          ])
        ).start();
      };

      animateDots();
    }

    // Keep tab bar visible always
    setTabBarVisible(true);

    // Cleanup function to restore tab bar when component unmounts
    return () => {
      setTabBarVisible(true);
    };
  }, [setTabBarVisible, isLoading, isGenerating, isGeneratingTasks]);

  // Rotate status messages during task generation
  useEffect(() => {
    let statusInterval: NodeJS.Timeout;
    
    if (isGeneratingTasks) {
      statusInterval = setInterval(() => {
        setCurrentStatusIndex((prevIndex) => 
          (prevIndex + 1) % statusMessages.length
        );
      }, 1500); // Change message every 1.5 seconds
    }

    return () => {
      if (statusInterval) {
        clearInterval(statusInterval);
      }
    };
  }, [isGeneratingTasks, statusMessages.length]);

  // Keep tab bar visible always - remove conditional hiding
  useEffect(() => {
    setTabBarVisible(true);
  }, [hasGeneratedToday, isLoading, setTabBarVisible]);

  const loadHistoricalTasks = async () => {
    try {
      const userId = user?.id || "guest";
      const stored = await AsyncStorage.getItem(`historical_tasks_${userId}`);
      if (stored) {
        setHistoricalTasks(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error loading historical tasks:", error);
    }
  };

  const saveHistoricalTasks = async (date: string, tasks: Task[]) => {
    try {
      const userId = user?.id || "guest";
      const currentHistory = { ...historicalTasks };
      currentHistory[date] = tasks;
      setHistoricalTasks(currentHistory);
      await AsyncStorage.setItem(
        `historical_tasks_${userId}`,
        JSON.stringify(currentHistory)
      );
    } catch (error) {
      console.error("Error saving historical tasks:", error);
    }
  };

  const checkTodayGeneration = async () => {
    try {
      const lastGeneratedDate = await AsyncStorage.getItem(
        `tasks_last_generated_${user?.id}`
      );
      const savedTasks = await AsyncStorage.getItem(
        `tasks_today_${user?.id}_${today}`
      );

      if (lastGeneratedDate === today && savedTasks) {
        setHasGeneratedToday(true);
        setTodayTasks(JSON.parse(savedTasks));
      } else {
        setHasGeneratedToday(false);
        setTodayTasks([]);
      }
    } catch (error) {
      console.error("Error checking task generation:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateTasks = async () => {
    if (isGenerating || isGeneratingTasks) return; // Prevent multiple simultaneous generations

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Animate button press
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    try {
      // Show task generation loading state
      setIsGeneratingTasks(true);

      // Generate AI tasks based on onboarding answers
      const aiTasks = await generateAITasks();

      // Save to storage
      const userId = user?.id || "guest";
      await AsyncStorage.setItem(`tasks_last_generated_${userId}`, today);
      await AsyncStorage.setItem(
        `tasks_today_${userId}_${today}`,
        JSON.stringify(aiTasks)
      );

      setTodayTasks(aiTasks);
      setHasGeneratedToday(true);

      // Animate in the new tasks
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    } catch (error) {
      console.error("Error generating AI tasks:", error);

      // Handle different error types with specific messages and buttons
      if (errorType === 'subscription') {
        showAlert({
          title: "Subscription Required",
          message: "You need an active subscription to generate personalized AI tasks. Would you like to upgrade or use standard tasks?",
          type: "error",
          buttons: [
            {
              text: "Upgrade Now",
              onPress: () => {
                hideAlert();
                // TODO: Navigate to subscription/upgrade screen
                console.log("Navigate to upgrade screen");
              },
              style: "default",
            },
            {
              text: "Use Standard Tasks",
              onPress: () => {
                hideAlert();
                generateFallbackTasks();
              },
              style: "default",
            },
          ],
        });
      } else if (errorType === 'rate_limit') {
        showAlert({
          title: "Daily Limit Reached",
          message: "You've reached your daily limit of 3 AI task generations. You can try again tomorrow or use standard tasks.",
          type: "error",
          buttons: [
            {
              text: "Use Standard Tasks",
              onPress: () => {
                hideAlert();
                generateFallbackTasks();
              },
              style: "default",
            },
            {
              text: "OK",
              onPress: () => hideAlert(),
              style: "cancel",
            },
          ],
        });
      } else {
        // General error handling
        showAlert({
          title: "Task Generation Failed",
          message: "We couldn't generate personalized tasks right now. Would you like to try again or use standard tasks?",
          type: "error",
          buttons: [
            {
              text: "Try Again",
              onPress: () => {
                hideAlert();
                generateTasks();
              },
              style: "default",
            },
            {
              text: "Use Standard Tasks",
              onPress: () => {
                hideAlert();
                generateFallbackTasks();
              },
              style: "default",
            },
          ],
        });
      }
    } finally {
      setIsGeneratingTasks(false);
    }
  };

  // Fallback function for when AI generation fails
  const generateFallbackTasks = async () => {
    try {
      // Show task generation loading state for fallback too
      setIsGeneratingTasks(true);

      // Load user interests from AsyncStorage for fallback
      const userInterestsData = await AsyncStorage.getItem("userInterests");
      let userInterests: Record<string, boolean> = {};

      if (userInterestsData) {
        userInterests = JSON.parse(userInterestsData);
      }

      // Create some basic tasks as fallback
      const fallbackTasks: Task[] = [
        {
          id: `fallback_1_${Date.now()}`,
          title: "Morning Meditation",
          description: "Start your day with 10 minutes of mindfulness",
          category: "mindfulness",
          completed: false,
          icon: "meditation",
        },
        {
          id: `fallback_2_${Date.now()}`,
          title: "Drink Water",
          description: "Stay hydrated throughout the day",
          category: "selfcare",
          completed: false,
          icon: "cup-water",
        },
        {
          id: `fallback_3_${Date.now()}`,
          title: "Take a Walk",
          description: "Get some fresh air and movement",
          category: "fitness",
          completed: false,
          icon: "walk",
        },
        {
          id: `fallback_4_${Date.now()}`,
          title: "Read Something",
          description: "Spend time learning or being inspired",
          category: "learning",
          completed: false,
          icon: "book-open-page-variant",
        },
        {
          id: `fallback_5_${Date.now()}`,
          title: "Connect with Someone",
          description: "Reach out to a friend or family member",
          category: "social",
          completed: false,
          icon: "phone",
        },
        {
          id: `fallback_6_${Date.now()}`,
          title: "Practice Gratitude",
          description: "Write down three things you're thankful for",
          category: "mindfulness",
          completed: false,
          icon: "heart-multiple",
        },
        {
          id: `fallback_7_${Date.now()}`,
          title: "Healthy Meal",
          description: "Prepare or enjoy a nutritious meal",
          category: "nutrition",
          completed: false,
          icon: "food-apple",
        },
        {
          id: `fallback_8_${Date.now()}`,
          title: "Self-Care Time",
          description: "Do something kind for yourself",
          category: "selfcare",
          completed: false,
          icon: "heart",
        },
      ];

      // Save fallback tasks
      const userId = user?.id || "guest";
      await AsyncStorage.setItem(`tasks_last_generated_${userId}`, today);
      await AsyncStorage.setItem(
        `tasks_today_${userId}_${today}`,
        JSON.stringify(fallbackTasks)
      );

      setTodayTasks(fallbackTasks);
      setHasGeneratedToday(true);
    } catch (error) {
      console.error("Error generating fallback tasks:", error);
      showAlert({
        title: "Error",
        message: "Unable to generate tasks. Please try again later.",
        type: "error",
        buttons: [{ text: "OK", style: "default" }],
      });
    } finally {
      setIsGeneratingTasks(false);
    }
  };

  const toggleTask = async (taskId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const updatedTasks = todayTasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );

    setTodayTasks(updatedTasks);

    // Save updated tasks
    const userId = user?.id || "guest";
    const today = new Date().toDateString();
    await AsyncStorage.setItem(
      `daily_tasks_${userId}_${today}`,
      JSON.stringify(updatedTasks)
    );

    // Also save to historical tasks
    await saveHistoricalTasks(today, updatedTasks);

    // Update progress animation
    const completedCount = updatedTasks.filter((task) => task.completed).length;
    const progress = completedCount / updatedTasks.length;

    Animated.timing(progressAnimation, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();

    // Check if all tasks are completed and show congratulations modal
    if (completedCount === updatedTasks.length && updatedTasks.length > 0) {
      // Small delay to let the progress animation complete
      setTimeout(() => {
        setShowTaskCompletionModal(true);
      }, 600);
    }
  };

  const completedCount = todayTasks.filter((task) => task.completed).length;

  // Show task generation loading screen
  if (isGeneratingTasks) {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />

        {/* Premium Layered Background - matching main screen */}
        <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />

        {/* Base Gradient Layer */}
        <LinearGradient
          colors={["#0A0F1C", "#0F172A", "#1E293B", "#000000"]}
          locations={[0, 0.3, 0.7, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Blue Accent Gradient */}
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.15)",
            "rgba(59, 130, 246, 0.05)",
            "rgba(79, 70, 229, 0.08)",
            "rgba(59, 130, 246, 0.03)",
            "transparent",
          ]}
          locations={[0, 0.2, 0.5, 0.8, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Radial Light Effect */}
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.08)",
            "rgba(59, 130, 246, 0.04)",
            "transparent",
          ]}
          style={[
            StyleSheet.absoluteFill,
            {
              transform: [{ scale: 1.5 }],
            },
          ]}
        />

        <FloatingParticles />

        <SafeAreaView style={styles.safeArea}>
          <View style={styles.taskGenerationContainer}>
            <View style={styles.taskGenerationContent}>

              {/* Title Section with Better Typography */}
              <View style={styles.titleSection}>
                <View style={styles.subtitleContainer}>
                  <ThemedText style={styles.taskGenerationSubtitle}>
                    Creating personalized tasks for your{" "}
                    <ThemedText style={styles.taskGenerationHighlight}>
                      recovery journey
                    </ThemedText>
                  </ThemedText>
                </View>
              </View>

              {/* Modern Progress Indicator */}
              <View style={styles.progressSection}>
                <View style={styles.progressTrack}>
                  <Animated.View 
                    style={[
                      styles.progressIndicator,
                      {
                        transform: [{
                          scaleX: loadingPulse.interpolate({
                            inputRange: [1, 1.2],
                            outputRange: [0.3, 0.8],
                          })
                        }]
                      }
                    ]}
                  >
                    <LinearGradient
                      colors={["#60A5FA", "#3B82F6", "#2563EB"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.progressGradient}
                    />
                  </Animated.View>
                </View>
              </View>

              {/* Elegant Loading Dots */}
              <View style={styles.dotsContainer}>
                <Animated.View style={[
                  styles.modernDot,
                  {
                    opacity: dot1Anim,
                    transform: [{
                      scale: dot1Anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.4, 1],
                      })
                    }]
                  }
                ]} />
                <Animated.View style={[
                  styles.modernDot,
                  {
                    opacity: dot2Anim,
                    transform: [{
                      scale: dot2Anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.4, 1],
                      })
                    }]
                  }
                ]} />
                <Animated.View style={[
                  styles.modernDot,
                  {
                    opacity: dot3Anim,
                    transform: [{
                      scale: dot3Anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.4, 1],
                      })
                    }]
                  }
                ]} />
              </View>

              {/* Status Text with Better Styling */}
              <View style={styles.statusSection}>
                <ThemedText style={styles.statusText}>
                  {statusMessages[currentStatusIndex]}
                </ThemedText>
              </View>

              {/* Subtle Bottom Accent */}
              <View style={styles.bottomAccent}>
                <LinearGradient
                  colors={["transparent", "rgba(59, 130, 246, 0.1)", "transparent"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.accentLine}
                />
              </View>

            </View>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />

        {/* Premium Layered Background - matching main screen */}
        <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />

        {/* Base Gradient Layer */}
        <LinearGradient
          colors={["#0A0F1C", "#0F172A", "#1E293B", "#000000"]}
          locations={[0, 0.3, 0.7, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Blue Accent Gradient */}
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.15)",
            "rgba(59, 130, 246, 0.05)",
            "rgba(79, 70, 229, 0.08)",
            "rgba(59, 130, 246, 0.03)",
            "transparent",
          ]}
          locations={[0, 0.2, 0.5, 0.8, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Radial Light Effect */}
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.08)",
            "rgba(59, 130, 246, 0.04)",
            "transparent",
          ]}
          style={[
            StyleSheet.absoluteFill,
            {
              transform: [{ scale: 1.5 }],
            },
          ]}
        />

        <FloatingParticles />

        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <View style={styles.loadingContent}>
              <Animated.View style={{ transform: [{ scale: loadingPulse }] }}>
                <MaterialCommunityIcons 
                  name="auto-fix" 
                  size={48} 
                  color="#3B82F6" 
                  style={styles.loadingIcon}
                />
              </Animated.View>
              <ThemedText style={styles.loadingTitle}>
                {isGenerating ? "Creating Your Tasks" : "Loading Tasks"}
              </ThemedText>
              <ThemedText style={styles.loadingText}>
                {isGenerating ? "Generating personalized tasks based on your preferences..." : "Loading your tasks..."}
              </ThemedText>
            </View>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  if (!hasGeneratedToday) {
    return (
      <>
        <ThemedView style={styles.container}>
          <StatusBar style="light" />

          {/* Premium Layered Background - matching home screen */}
          <View
            style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]}
          />

          {/* Base Gradient Layer */}
          <LinearGradient
            colors={["#0A0F1C", "#0F172A", "#1E293B", "#000000"]}
            locations={[0, 0.3, 0.7, 1]}
            style={StyleSheet.absoluteFill}
          />

          {/* Blue Accent Gradient */}
          <LinearGradient
            colors={[
              "rgba(59, 130, 246, 0.15)",
              "rgba(59, 130, 246, 0.05)",
              "rgba(79, 70, 229, 0.08)",
              "rgba(59, 130, 246, 0.03)",
              "transparent",
            ]}
            locations={[0, 0.2, 0.5, 0.8, 1]}
            style={StyleSheet.absoluteFill}
          />

          {/* Radial Light Effect */}
          <LinearGradient
            colors={[
              "rgba(59, 130, 246, 0.08)",
              "rgba(59, 130, 246, 0.04)",
              "transparent",
            ]}
            style={[
              StyleSheet.absoluteFill,
              {
                transform: [{ scale: 1.5 }],
              },
            ]}
          />

          <FloatingParticles />

          <SafeAreaView
            style={styles.safeArea}
            edges={["top", "left", "right", "bottom"]}
          >
            <TaskHeader
              onHistoryPress={() => setShowHistory(true)}
              onProgressToggle={() => setShowCompleted(!showCompleted)}
              showCompleted={showCompleted}
              fadeAnim={fadeAnim}
            />
          </SafeAreaView>

          <TaskHistoryModal
            visible={showHistory}
            onClose={() => setShowHistory(false)}
            historicalTasks={historicalTasks}
          />
        </ThemedView>

        {/* Full-screen welcome overlay */}
        <WelcomeScreen
          onGenerateTasks={generateTasks}
          buttonScale={buttonScale}
          fadeAnim={fadeAnim}
        />
      </>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Premium Layered Background - matching home screen */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />

      {/* Base Gradient Layer */}
      <LinearGradient
        colors={["#0A0F1C", "#0F172A", "#1E293B", "#000000"]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Blue Accent Gradient */}
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.15)",
          "rgba(59, 130, 246, 0.05)",
          "rgba(79, 70, 229, 0.08)",
          "rgba(59, 130, 246, 0.03)",
          "transparent",
        ]}
        locations={[0, 0.2, 0.5, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Radial Light Effect */}
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.08)",
          "rgba(59, 130, 246, 0.04)",
          "transparent",
        ]}
        style={[
          StyleSheet.absoluteFill,
          {
            transform: [{ scale: 1.5 }],
          },
        ]}
      />

      <FloatingParticles />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <TaskHeader
            onHistoryPress={() => setShowHistory(true)}
            onProgressToggle={() => setShowCompleted(!showCompleted)}
            showCompleted={showCompleted}
            fadeAnim={fadeAnim}
          />

          <ProgressBar
            completedCount={completedCount}
            totalTasks={todayTasks.length}
            progressAnimation={progressAnimation}
            fadeAnim={fadeAnim}
          />

          <TasksList
            tasks={todayTasks}
            onToggleTask={toggleTask}
            fadeAnim={fadeAnim}
          />

          <CountdownTimer fadeAnim={fadeAnim} />
        </ScrollView>
      </SafeAreaView>

      <TaskHistoryModal
        visible={showHistory}
        onClose={() => setShowHistory(false)}
        historicalTasks={historicalTasks}
      />

      {/* Task Completion Modal */}
      <OttoModal
        visible={showTaskCompletionModal}
        onClose={() => setShowTaskCompletionModal(false)}
        imageSource={require("@/assets/images/otto-tasks.png")}
        title="All Tasks Complete!"
        message="Checklist champion! Each tick is proof of progress—treat yourself to a deep breath."
        buttonText="Amazing!"
        buttonIcon="star"
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: -60,
  },
  safeArea: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContent: {
    alignItems: "center",
  },
  loadingIcon: {
    marginBottom: 16,
  },
  loadingTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  loadingText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontFamily: "RethinkSans",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  taskGenerationContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  taskGenerationContent: {
    alignItems: "center",
    width: "100%",
  },
  titleSection: {
    marginBottom: 40,
    alignItems: "center",
  },
  subtitleContainer: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  taskGenerationTitle: {
    fontSize: 36,
    fontWeight: "900",
    color: "#FFFFFF",
    marginBottom: 20,
    textAlign: "center",
    fontFamily: "RethinkSans",
    letterSpacing: 1.2,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
  },
  taskGenerationSubtitle: {
    fontSize: 20,
    color: "#F3F4F6",
    fontFamily: "RethinkSans",
    textAlign: "center",
    lineHeight: 28,
    letterSpacing: 0.8,
    textShadowColor: "rgba(0, 0, 0, 0.6)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  taskGenerationHighlight: {
    fontSize: 20,
    color: "#60A5FA",
    fontWeight: "800",
    fontFamily: "RethinkSans",
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  progressSection: {
    marginBottom: 40,
    alignItems: "center",
    width: "100%",
  },
  progressTrack: {
    width: 280,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    marginBottom: 30,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  progressIndicator: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
  },
  progressGradient: {
    flex: 1,
    borderRadius: 4,
  },
  dotsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  modernDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#60A5FA",
    marginHorizontal: 8,
    shadowColor: "#60A5FA",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  statusSection: {
    marginBottom: 40,
    paddingHorizontal: 40,
    alignItems: "center",
  },
  statusText: {
    fontSize: 18,
    color: "#D1D5DB",
    fontFamily: "RethinkSans",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.8,
    lineHeight: 24,
    textShadowColor: "rgba(0, 0, 0, 0.7)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  bottomAccent: {
    marginTop: 20,
    width: "100%",
    height: 2,
    alignItems: "center",
  },
  accentLine: {
    width: 120,
    height: 2,
    borderRadius: 1,
  },
});
