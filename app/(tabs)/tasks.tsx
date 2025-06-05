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
      title: "Avoid Processed Foods",
      description: "Choose whole foods over processed alternatives",
      icon: "food",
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
      title: "Help Someone",
      description: "Do a kind act for someone else",
      icon: "hand-heart",
    },
    {
      title: "Social Activity",
      description: "Engage in a social hobby or group activity",
      icon: "account-multiple",
    },
  ],
  creativity: [
    {
      title: "Creative Expression",
      description: "Spend time on art, music, or writing",
      icon: "palette",
    },
    {
      title: "Photography Walk",
      description: "Take photos of interesting things around you",
      icon: "camera",
    },
    {
      title: "Write in Journal",
      description: "Reflect on your day and thoughts",
      icon: "pencil",
    },
    {
      title: "Try a New Recipe",
      description: "Cook something you've never made before",
      icon: "chef-hat",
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
      // Generate 5-7 random tasks from different categories
      const allCategories = Object.keys(TASK_CATEGORIES);
      const selectedTasks: Task[] = [];
      const tasksPerCategory = Math.floor(6 / allCategories.length);

      allCategories.forEach((category) => {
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

      // Add one extra random task
      const randomCategory =
        allCategories[Math.floor(Math.random() * allCategories.length)];
      const randomTask =
        TASK_CATEGORIES[randomCategory as keyof typeof TASK_CATEGORIES][
          Math.floor(
            Math.random() *
              TASK_CATEGORIES[randomCategory as keyof typeof TASK_CATEGORIES]
                .length
          )
        ];

      selectedTasks.push({
        id: `extra_${Date.now()}`,
        title: randomTask.title,
        description: randomTask.description,
        category: randomCategory,
        completed: false,
        icon: randomTask.icon,
      });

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
