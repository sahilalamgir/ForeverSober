import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from "react-native";

interface TaskHeaderProps {
  onHistoryPress: () => void;
  onProgressToggle: () => void;
  showCompleted: boolean;
  fadeAnim?: Animated.Value;
}

const TaskHeader: React.FC<TaskHeaderProps> = ({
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
                outputRange: [-20, 0],
              }),
            },
          ],
        },
      ]}
    >
      <View style={styles.headerContent}>
        <Text style={styles.greeting}>Today's Focus</Text>
        <Text style={styles.title}>Daily Tasks</Text>
        <Text style={styles.subtitle}>
          Complete your personalized tasks and build positive habits
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 32,
  },
  headerContent: {
    alignItems: "center",
  },
  greeting: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 12,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    textAlign: "center",
    lineHeight: 22,
    fontWeight: "400",
    maxWidth: 280,
  },
});

export default TaskHeader;
