import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/contexts/AuthContext";

// Import modular components
import TaskHeader from "@/components/tasks/TaskHeader";
import WelcomeScreen from "@/components/tasks/WelcomeScreen";
import ProgressBar from "@/components/tasks/ProgressBar";
import TasksList from "@/components/tasks/TasksList";
import RegenerateButton from "@/components/tasks/RegenerateButton";
import TaskHistoryModal from "@/components/tasks/TaskHistoryModal";
import FloatingParticles from "@/components/tasks/FloatingParticles";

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
  const [hasGeneratedToday, setHasGeneratedToday] = useState(false);
  const [todayTasks, setTodayTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [buttonScale] = useState(new Animated.Value(1));
  const [progressAnimation] = useState(new Animated.Value(0));
  const [showCompleted, setShowCompleted] = useState(false);
  const [showTaskHistory, setShowTaskHistory] = useState(false);
  const [historicalTasks, setHistoricalTasks] = useState<{
    [key: string]: Task[];
  }>({});
  const [fadeAnim] = useState(new Animated.Value(0));

  const today = new Date().toDateString();

  useEffect(() => {
    checkTodayGeneration();
    loadHistoricalTasks();

    // Animate entrance
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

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
      // Load user interests from AsyncStorage
      const userInterestsData = await AsyncStorage.getItem("userInterests");
      let userInterests: Record<string, boolean> = {};

      if (userInterestsData) {
        userInterests = JSON.parse(userInterestsData);
      }

      // Map interests to task categories
      const interestToCategoryMap: Record<string, string> = {
        exercise: "fitness",
        yoga: "mindfulness",
        sports: "fitness",
        nutrition: "nutrition",
        music: "creativity",
        art: "creativity",
        writing: "creativity",
        photography: "creativity",
        reading: "learning",
        languages: "learning",
        skills: "learning",
        technology: "learning",
        volunteering: "social",
        socializing: "social",
        networking: "social",
        gardening: "nature",
        hiking: "nature",
        travel: "nature",
        mindfulness: "mindfulness",
        spirituality: "mindfulness",
        selfcare: "selfcare",
      };

      // Get categories based on user's enabled interests
      const enabledInterests = Object.keys(userInterests).filter(
        (interest) => userInterests[interest]
      );

      const preferredCategories = enabledInterests
        .map((interest) => interestToCategoryMap[interest])
        .filter(
          (category) =>
            category &&
            TASK_CATEGORIES[category as keyof typeof TASK_CATEGORIES]
        );

      // Remove duplicates
      const uniqueCategories = [...new Set(preferredCategories)];

      // If no interests selected, use all categories
      const categoriesToUse =
        uniqueCategories.length > 0
          ? uniqueCategories
          : Object.keys(TASK_CATEGORIES);

      const selectedTasks: Task[] = [];
      const targetTaskCount = 6;
      const tasksPerCategory = Math.max(
        1,
        Math.floor(targetTaskCount / categoriesToUse.length)
      );

      // Generate tasks from preferred categories
      categoriesToUse.forEach((category) => {
        const categoryTasks =
          TASK_CATEGORIES[category as keyof typeof TASK_CATEGORIES];
        const shuffled = [...categoryTasks].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, tasksPerCategory);

        selected.forEach((task, index) => {
          selectedTasks.push({
            id: `${category}_${index}_${Date.now()}`,
            title: task.title,
            description: task.description,
            category: category,
            completed: false,
            icon: task.icon,
          });
        });
      });

      // Fill remaining slots if we have fewer than target count
      while (
        selectedTasks.length < targetTaskCount &&
        categoriesToUse.length > 0
      ) {
        const randomCategory =
          categoriesToUse[Math.floor(Math.random() * categoriesToUse.length)];
        const categoryTasks =
          TASK_CATEGORIES[randomCategory as keyof typeof TASK_CATEGORIES];
        const availableTasks = categoryTasks.filter(
          (task) =>
            !selectedTasks.some((selected) => selected.title === task.title)
        );

        if (availableTasks.length > 0) {
          const randomTask =
            availableTasks[Math.floor(Math.random() * availableTasks.length)];
          selectedTasks.push({
            id: `extra_${selectedTasks.length}_${Date.now()}`,
            title: randomTask.title,
            description: randomTask.description,
            category: randomCategory,
            completed: false,
            icon: randomTask.icon,
          });
        } else {
          break; // No more unique tasks available
        }
      }

      // Shuffle the final list
      const finalTasks = selectedTasks.sort(() => Math.random() - 0.5);

      // Save to storage
      await AsyncStorage.setItem(`tasks_last_generated_${user?.id}`, today);
      await AsyncStorage.setItem(
        `tasks_today_${user?.id}_${today}`,
        JSON.stringify(finalTasks)
      );

      setTodayTasks(finalTasks);
      setHasGeneratedToday(true);
    } catch (error) {
      console.error("Error generating tasks:", error);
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
  };

  const completedCount = todayTasks.filter((task) => task.completed).length;

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <ThemedText style={styles.loadingText}>
              Loading your tasks...
            </ThemedText>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  if (!hasGeneratedToday) {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />
        <LinearGradient
          colors={["#0f172a", "#1e293b", "#334155"]}
          style={styles.gradient}
        >
          <FloatingParticles count={8} />

          <SafeAreaView
            style={styles.safeArea}
            edges={["top", "left", "right", "bottom"]}
          >
            <TaskHeader
              onHistoryPress={() => setShowTaskHistory(true)}
              onProgressToggle={() => setShowCompleted(!showCompleted)}
              showCompleted={showCompleted}
              fadeAnim={fadeAnim}
            />

            <WelcomeScreen
              onGenerateTasks={generateTasks}
              buttonScale={buttonScale}
              fadeAnim={fadeAnim}
            />
          </SafeAreaView>

          <TaskHistoryModal
            visible={showTaskHistory}
            onClose={() => setShowTaskHistory(false)}
            historicalTasks={historicalTasks}
          />
        </LinearGradient>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#0f172a", "#1e293b", "#334155"]}
        style={styles.gradient}
      >
        <SafeAreaView
          style={styles.safeArea}
          edges={["top", "left", "right", "bottom"]}
        >
          <FloatingParticles count={6} />

          <ScrollView
            style={styles.tasksContainer}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <TaskHeader
              onHistoryPress={() => setShowTaskHistory(true)}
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

            <RegenerateButton
              onRegenerate={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                generateTasks();
              }}
              fadeAnim={fadeAnim}
            />
          </ScrollView>
        </SafeAreaView>

        <TaskHistoryModal
          visible={showTaskHistory}
          onClose={() => setShowTaskHistory(false)}
          historicalTasks={historicalTasks}
        />
      </LinearGradient>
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
  loadingText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontFamily: "RethinkSans",
  },
  tasksContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 160,
  },
  gradient: {
    flex: 1,
  },
});
