import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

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

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle }) => {
  return (
    <TouchableOpacity
      style={[styles.taskItem, task.completed && styles.taskItemCompleted]}
      onPress={() => onToggle(task.id)}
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
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{task.category}</Text>
            </View>
          </View>
        </View>
        <View
          style={[
            styles.taskCheckbox,
            task.completed && styles.taskCheckboxCompleted,
          ]}
        >
          {task.completed && (
            <MaterialCommunityIcons name="check" size={16} color="#FFFFFF" />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  taskItem: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  taskItemCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderColor: "rgba(16, 185, 129, 0.4)",
    shadowColor: "#10B981",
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
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  taskIconCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    borderColor: "rgba(16, 185, 129, 0.4)",
  },
  taskText: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  taskTitleCompleted: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  taskDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    lineHeight: 20,
    marginBottom: 8,
    fontWeight: "500",
  },
  taskDescriptionCompleted: {
    textDecorationLine: "line-through",
    color: "#6B7280",
  },
  categoryBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  categoryText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#93C5FD",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  taskCheckbox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
  },
  taskCheckboxCompleted: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },
});

export default TaskItem;
