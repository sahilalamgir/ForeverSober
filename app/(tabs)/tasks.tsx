import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  FlatList,
  ScrollView,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/contexts/AuthContext";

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

const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 18000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 80,
              duration: 18000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 4000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 4000,
                useNativeDriver: true,
              }),
            ]),
          ]),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 30, -30],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.4, 0.4, 0],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          transform: [{ translateY }, { translateX }, { scale }],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <LinearGradient
        colors={["rgba(59, 130, 246, 0.6)", "rgba(59, 130, 246, 0.2)"]}
        style={styles.particleGradient}
      />
    </Animated.View>
  );
};

export default function TasksScreen() {
  const { user } = useAuth();
  const [hasGeneratedToday, setHasGeneratedToday] = useState(false);
  const [todayTasks, setTodayTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [buttonScale] = useState(new Animated.Value(1));
  const [showWelcome, setShowWelcome] = useState(false);
  const [progressAnimation] = useState(new Animated.Value(0));
  const [showCompleted, setShowCompleted] = useState(false);
  const [showTaskHistory, setShowTaskHistory] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [historicalTasks, setHistoricalTasks] = useState<{
    [key: string]: Task[];
  }>({});

  const today = new Date().toDateString();

  useEffect(() => {
    checkTodayGeneration();
    loadHistoricalTasks();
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

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const getMotivationalMessage = () => {
    const messages = [
      "Every small step counts! 🌟",
      "You're building something amazing! 💪",
      "Consistency is your superpower! ⚡",
      "Progress, not perfection! 🎯",
      "You've got this! 🚀",
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const completedCount = todayTasks.filter((task) => task.completed).length;
  const progressPercentage =
    todayTasks.length > 0 ? (completedCount / todayTasks.length) * 100 : 0;

  const TaskHistoryModal = () => {
    const pastDates = Object.keys(historicalTasks).sort(
      (a, b) => new Date(b).getTime() - new Date(a).getTime()
    );

    return (
      <Modal
        visible={showTaskHistory}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <ThemedView style={styles.container}>
          <LinearGradient
            colors={["#0f172a", "#1e293b", "#334155"]}
            style={styles.gradient}
          >
            <SafeAreaView
              style={styles.safeArea}
              edges={["top", "left", "right"]}
            >
              <View style={styles.modalHeader}>
                <ThemedText type="title" style={styles.modalTitle}>
                  Task History
                </ThemedText>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowTaskHistory(false)}
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.historyScrollView}>
                {pastDates.map((date) => {
                  const dateObj = new Date(date);
                  const dayTasks = historicalTasks[date];
                  const completedCount = dayTasks.filter(
                    (task) => task.completed
                  ).length;
                  const totalTasks = dayTasks.length;

                  return (
                    <View key={date} style={styles.historyDateSection}>
                      <View style={styles.historyDateHeader}>
                        <ThemedText style={styles.historyDate}>
                          {dateObj.toDateString()}
                        </ThemedText>
                        <View style={styles.historyProgress}>
                          <ThemedText style={styles.historyProgressText}>
                            {completedCount}/{totalTasks} completed
                          </ThemedText>
                        </View>
                      </View>

                      <View style={styles.historyTasksList}>
                        {dayTasks.map((task) => (
                          <View
                            key={task.id}
                            style={[
                              styles.historyTaskItem,
                              task.completed && styles.historyTaskItemCompleted,
                            ]}
                          >
                            <MaterialCommunityIcons
                              name={task.icon as any}
                              size={20}
                              color={task.completed ? "#10B981" : "#3B82F6"}
                            />
                            <ThemedText
                              style={[
                                styles.historyTaskTitle,
                                task.completed &&
                                  styles.historyTaskTitleCompleted,
                              ]}
                            >
                              {task.title}
                            </ThemedText>
                            {task.completed && (
                              <MaterialCommunityIcons
                                name="check-circle"
                                size={16}
                                color="#10B981"
                              />
                            )}
                          </View>
                        ))}
                      </View>
                    </View>
                  );
                })}

                {pastDates.length === 0 && (
                  <View style={styles.emptyHistory}>
                    <MaterialCommunityIcons
                      name="calendar-blank"
                      size={48}
                      color="#6B7280"
                    />
                    <ThemedText style={styles.emptyHistoryText}>
                      No task history yet
                    </ThemedText>
                  </View>
                )}
              </ScrollView>
            </SafeAreaView>
          </LinearGradient>
        </ThemedView>
      </Modal>
    );
  };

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
          {/* Floating particles */}
          {Array.from({ length: 8 }, (_, index) => (
            <FloatingParticle key={index} delay={index * 2000} />
          ))}

          <SafeAreaView
            style={styles.safeArea}
            edges={["top", "left", "right"]}
          >
            <View style={styles.header}>
              <View style={styles.headerTop}>
                <TouchableOpacity
                  style={styles.historyButton}
                  onPress={() => setShowTaskHistory(true)}
                >
                  <MaterialCommunityIcons
                    name="calendar-clock"
                    size={24}
                    color="#3B82F6"
                  />
                </TouchableOpacity>

                <ThemedText type="title" style={styles.title}>
                  Daily Tasks
                </ThemedText>

                <TouchableOpacity
                  style={styles.progressButton}
                  onPress={() => setShowCompleted(!showCompleted)}
                >
                  <MaterialCommunityIcons
                    name={showCompleted ? "eye-off" : "progress-check"}
                    size={24}
                    color="#10B981"
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.welcomeContent}>
                <View style={styles.welcomeHeader}>
                  <View style={styles.iconContainer}>
                    <LinearGradient
                      colors={[
                        "rgba(59, 130, 246, 0.3)",
                        "rgba(59, 130, 246, 0.1)",
                      ]}
                      style={styles.logoGlow}
                    />
                    <View style={styles.icon}>
                      <MaterialCommunityIcons
                        name="target"
                        size={80}
                        color="#3B82F6"
                      />
                    </View>
                  </View>

                  <ThemedText style={styles.greeting}>
                    {getGreeting()}
                  </ThemedText>
                  <ThemedText style={styles.motivationalMessage}>
                    {getMotivationalMessage()}
                  </ThemedText>
                  <ThemedText style={styles.dateText}>
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </ThemedText>
                </View>

                <View style={styles.ctaSection}>
                  <ThemedText style={styles.ctaText}>
                    Ready to make today amazing? Let's create your personalized
                    daily tasks!
                  </ThemedText>

                  <Animated.View
                    style={{ transform: [{ scale: buttonScale }] }}
                  >
                    <TouchableOpacity
                      style={styles.generateButton}
                      onPress={generateTasks}
                      activeOpacity={0.8}
                    >
                      <LinearGradient
                        colors={["#3B82F6", "#1E40AF"]}
                        style={styles.buttonGradient}
                      >
                        <MaterialCommunityIcons
                          name="auto-fix"
                          size={24}
                          color="#FFFFFF"
                        />
                        <ThemedText style={styles.buttonText}>
                          Generate Today's Tasks
                        </ThemedText>
                      </LinearGradient>
                    </TouchableOpacity>
                  </Animated.View>
                </View>
              </View>
            </View>
          </SafeAreaView>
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
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
          {/* Floating particles */}
          {Array.from({ length: 6 }, (_, i) => (
            <FloatingParticle key={i} delay={i * 3000} />
          ))}

          <ScrollView
            style={styles.tasksContainer}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.tasksHeader}>
              <View style={styles.headerTop}>
                <TouchableOpacity
                  style={styles.historyButton}
                  onPress={() => setShowTaskHistory(true)}
                >
                  <MaterialCommunityIcons
                    name="calendar-clock"
                    size={24}
                    color="#3B82F6"
                  />
                </TouchableOpacity>

                <ThemedText type="title" style={styles.tasksTitle}>
                  Daily Tasks
                </ThemedText>

                <TouchableOpacity
                  style={styles.progressButton}
                  onPress={() => setShowCompleted(!showCompleted)}
                >
                  <MaterialCommunityIcons
                    name={showCompleted ? "eye-off" : "progress-check"}
                    size={24}
                    color="#10B981"
                  />
                </TouchableOpacity>
              </View>

              <ThemedText style={styles.dateText}>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </ThemedText>

              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <Animated.View
                    style={[
                      styles.progressFill,
                      {
                        width: progressAnimation.interpolate({
                          inputRange: [0, 1],
                          outputRange: ["0%", "100%"],
                        }),
                        backgroundColor: progressAnimation.interpolate({
                          inputRange: [0, 1],
                          outputRange: ["#3B82F6", "#10B981"],
                        }),
                      },
                    ]}
                  />
                </View>
                <ThemedText style={styles.progressText}>
                  {completedCount}/{todayTasks.length} completed
                </ThemedText>
              </View>
            </View>

            {/* Tasks List */}
            <View style={styles.tasksList}>
              {todayTasks.map((task) => (
                <TouchableOpacity
                  key={task.id}
                  style={[
                    styles.taskItem,
                    task.completed && styles.taskItemCompleted,
                  ]}
                  onPress={() => toggleTask(task.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.taskContent}>
                    <View style={styles.taskLeft}>
                      <View
                        style={[
                          styles.taskIcon,
                          task.completed && styles.taskIconCompleted,
                        ]}
                      >
                        <MaterialCommunityIcons
                          name={task.icon as any}
                          size={24}
                          color={task.completed ? "#10B981" : "#3B82F6"}
                        />
                      </View>
                      <View style={styles.taskText}>
                        <ThemedText
                          style={[
                            styles.taskTitle,
                            task.completed && styles.taskTitleCompleted,
                          ]}
                        >
                          {task.title}
                        </ThemedText>
                        <ThemedText
                          style={[
                            styles.taskDescription,
                            task.completed && styles.taskDescriptionCompleted,
                          ]}
                        >
                          {task.description}
                        </ThemedText>
                      </View>
                    </View>
                    <View
                      style={[
                        styles.taskCheckbox,
                        task.completed && styles.taskCheckboxCompleted,
                      ]}
                    >
                      {task.completed && (
                        <MaterialCommunityIcons
                          name="check"
                          size={16}
                          color="#FFFFFF"
                        />
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Regenerate Button */}
            <View style={styles.regenerateSection}>
              <TouchableOpacity
                style={styles.regenerateButton}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  generateTasks();
                }}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons
                  name="refresh"
                  size={20}
                  color="#3B82F6"
                />
                <ThemedText style={styles.regenerateText}>
                  Generate New Tasks
                </ThemedText>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>

        <TaskHistoryModal />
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
  welcomeContent: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: "space-between",
    paddingTop: height * 0.1,
    paddingBottom: height * 0.05,
  },
  welcomeHeader: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
    position: "relative",
  },
  logoGlow: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -15,
    left: -15,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 75,
    padding: 30,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
    width: 150,
    height: 150,
  },
  greeting: {
    fontSize: 32,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 8,
  },
  motivationalMessage: {
    fontSize: 20,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 16,
  },
  dateText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginBottom: 24,
  },
  ctaSection: {
    width: "100%",
    alignItems: "center",
    gap: 24,
  },
  ctaText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  generateButton: {
    width: width * 0.8,
    height: 56,
    borderRadius: 28,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    borderRadius: 28,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "RethinkSans",
    fontWeight: "600",
  },
  tasksContainer: {
    flex: 1,
  },
  tasksHeader: {
    paddingTop: 32,
    paddingBottom: 24,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  tasksTitle: {
    fontSize: 28,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 8,
  },
  progressContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },
  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginTop: 8,
  },
  tasksList: {
    gap: 16,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  taskItem: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  taskItemCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderColor: "rgba(16, 185, 129, 0.3)",
  },
  taskContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  taskIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  taskIconCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.2)",
  },
  taskText: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 4,
  },
  taskTitleCompleted: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  taskDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 20,
  },
  taskDescriptionCompleted: {
    textDecorationLine: "line-through",
    color: "#6B7280",
  },
  taskCheckbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
  },
  taskCheckboxCompleted: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },
  regenerateSection: {
    paddingVertical: 24,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  regenerateButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#3B82F6",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
  },
  regenerateText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    fontWeight: "600",
  },
  particle: {
    position: "absolute",
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 2,
  },
  scrollContent: {
    paddingBottom: 120, // Extra padding for tab bar
  },
  header: {
    padding: 24,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  historyButton: {
    padding: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  progressButton: {
    padding: 8,
  },
  gradient: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  closeButton: {
    padding: 8,
  },
  historyScrollView: {
    padding: 24,
  },
  historyDateSection: {
    marginBottom: 24,
  },
  historyDateHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  historyDate: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  historyProgress: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    padding: 4,
    borderRadius: 4,
  },
  historyProgressText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
  },
  historyTasksList: {
    marginTop: 8,
  },
  historyTaskItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  historyTaskItemCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
  },
  historyTaskTitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    marginLeft: 8,
  },
  historyTaskTitleCompleted: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  emptyHistory: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyHistoryText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    marginTop: 16,
  },
});
