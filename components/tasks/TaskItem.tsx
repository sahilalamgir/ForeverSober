import React, { useRef, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  icon: string;
}

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: string) => void;
}

// Confetti component
const ConfettiPiece: React.FC<{ delay: number; color: string }> = ({ delay, color }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.parallel([
        Animated.timing(animValue, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(rotateValue, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(scaleValue, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(scaleValue, {
            toValue: 0,
            duration: 1300,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -150],
  });

  const translateX = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, (Math.random() - 0.5) * 100],
  });

  const rotate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "720deg"],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.8, 1],
    outputRange: [0, 1, 1, 0],
  });

  return (
    <Animated.View
      style={[
        styles.confettiPiece,
        {
          backgroundColor: color,
          transform: [
            { translateY },
            { translateX },
            { rotate },
            { scale: scaleValue },
          ],
          opacity,
        },
      ]}
    />
  );
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle }) => {
  const [showConfetti, setShowConfetti] = React.useState(false);
  const bounceAnim = useRef(new Animated.Value(1)).current;

  const confettiColors = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"];

  const handleToggle = async () => {
    // Enhanced haptic feedback
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Bounce animation
    Animated.sequence([
      Animated.timing(bounceAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(bounceAnim, {
        toValue: 1.05,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(bounceAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Show confetti when completing task
    if (!task.completed) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }

    onToggle(task.id);
  };

  return (
    <Animated.View style={{ transform: [{ scale: bounceAnim }] }}>
      <TouchableOpacity
        style={[styles.taskItem, task.completed && styles.taskItemCompleted]}
        onPress={handleToggle}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={
            task.completed
              ? ["rgba(16, 185, 129, 0.2)", "rgba(16, 185, 129, 0.12)", "rgba(16, 185, 129, 0.08)"]
              : ["rgba(59, 130, 246, 0.15)", "rgba(139, 92, 246, 0.1)", "rgba(99, 102, 241, 0.08)"]
          }
          style={styles.taskGradient}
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
                <Text
                  style={[
                    styles.taskTitle,
                    task.completed && styles.taskTitleCompleted,
                  ]}
                >
                  {task.title}
                </Text>
                <Text
                  style={[
                    styles.taskDescription,
                    task.completed && styles.taskDescriptionCompleted,
                  ]}
                >
                  {task.description}
                </Text>
                <View style={[styles.categoryBadge, task.completed && styles.categoryBadgeCompleted]}>
                  <Text style={[styles.categoryText, task.completed && styles.categoryTextCompleted]}>
                    {task.category}
                  </Text>
                </View>
              </View>
            </View>
            <TouchableOpacity
              style={[
                styles.taskCheckbox,
                task.completed && styles.taskCheckboxCompleted,
              ]}
              onPress={handleToggle}
              activeOpacity={0.7}
            >
              {task.completed && (
                <MaterialCommunityIcons name="check" size={18} color="#FFFFFF" />
              )}
            </TouchableOpacity>
          </View>

          {/* Confetti Animation */}
          {showConfetti && (
            <View style={styles.confettiContainer}>
              {Array.from({ length: 12 }, (_, index) => (
                <ConfettiPiece
                  key={index}
                  delay={index * 50}
                  color={confettiColors[index % confettiColors.length]}
                />
              ))}
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  taskItem: {
    borderRadius: 24,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  taskItemCompleted: {
    borderColor: "rgba(16, 185, 129, 0.4)",
    shadowColor: "#10B981",
    shadowOpacity: 0.25,
  },
  taskGradient: {
    padding: 20,
    borderRadius: 24,
    position: "relative",
  },
  taskContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
  },
  taskIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    borderWidth: 1.5,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  taskIconCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    borderColor: "rgba(16, 185, 129, 0.5)",
    shadowColor: "#10B981",
  },
  taskText: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  taskTitleCompleted: {
    textDecorationLine: "line-through",
    color: "#D1D5DB",
  },
  taskDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    lineHeight: 20,
    marginBottom: 12,
    fontWeight: "400",
  },
  taskDescriptionCompleted: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  categoryBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  categoryBadgeCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    borderColor: "rgba(16, 185, 129, 0.4)",
  },
  categoryText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#BFDBFE",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  categoryTextCompleted: {
    color: "#A7F3D0",
  },
  taskCheckbox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  taskCheckboxCompleted: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
  },
  confettiContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: "none",
    zIndex: 10,
  },
  confettiPiece: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    top: "50%",
    left: "80%",
  },
});

export default TaskItem;
