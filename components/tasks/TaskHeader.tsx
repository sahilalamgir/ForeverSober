import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface TaskHeaderProps {
  onHistoryPress: () => void;
  onProgressToggle: () => void;
  showCompleted: boolean;
  fadeAnim?: Animated.Value;
}

const TaskHeader: React.FC<TaskHeaderProps> = ({
  onHistoryPress,
  onProgressToggle,
  showCompleted,
  fadeAnim,
}) => {
  return (
    <Animated.View
      style={[
        styles.headerContainer,
        fadeAnim && {
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-10, 0],
              }),
            },
          ],
        },
      ]}
    >
      <View style={styles.headerTop}>
        <TouchableOpacity
          style={styles.historyButton}
          onPress={onHistoryPress}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name="calendar-clock"
            size={20}
            color="#3B82F6"
          />
        </TouchableOpacity>

        <Text style={styles.title}>Daily Tasks</Text>

        <TouchableOpacity
          style={styles.progressButton}
          onPress={onProgressToggle}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name={showCompleted ? "eye-off" : "progress-check"}
            size={20}
            color="#10B981"
          />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    minHeight: 60,
  },
  historyButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  progressButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.4)",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default TaskHeader;
