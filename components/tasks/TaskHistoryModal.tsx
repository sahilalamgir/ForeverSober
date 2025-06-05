import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  icon: string;
}

interface TaskHistoryModalProps {
  visible: boolean;
  onClose: () => void;
  historicalTasks: { [key: string]: Task[] };
}

const TaskHistoryModal: React.FC<TaskHistoryModalProps> = ({
  visible,
  onClose,
  historicalTasks,
}) => {
  const pastDates = Object.keys(historicalTasks).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <Modal
      visible={visible}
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
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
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
                          <View style={styles.historyTaskContent}>
                            <ThemedText
                              style={[
                                styles.historyTaskTitle,
                                task.completed &&
                                  styles.historyTaskTitleCompleted,
                              ]}
                            >
                              {task.title}
                            </ThemedText>
                            <ThemedText style={styles.historyTaskCategory}>
                              {task.category}
                            </ThemedText>
                          </View>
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
                  <ThemedText style={styles.emptyHistorySubtext}>
                    Complete some tasks to see your history here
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  historyScrollView: {
    flex: 1,
    padding: 24,
  },
  historyDateSection: {
    marginBottom: 32,
  },
  historyDateHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  historyDate: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  historyProgress: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  historyProgressText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#93C5FD",
    fontWeight: "600",
  },
  historyTasksList: {
    gap: 12,
  },
  historyTaskItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  historyTaskItemCompleted: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderColor: "rgba(16, 185, 129, 0.3)",
  },
  historyTaskContent: {
    flex: 1,
    marginLeft: 12,
  },
  historyTaskTitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
  },
  historyTaskTitleCompleted: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  historyTaskCategory: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#6B7280",
    textTransform: "capitalize",
    marginTop: 2,
  },
  emptyHistory: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyHistoryText: {
    fontSize: 20,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    marginTop: 16,
    fontWeight: "600",
  },
  emptyHistorySubtext: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginTop: 8,
    textAlign: "center",
  },
});

export default TaskHistoryModal;
