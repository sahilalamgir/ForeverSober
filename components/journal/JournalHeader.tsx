import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

interface JournalHeaderProps {
  currentDate: Date;
  isToday: boolean;
  canGoForward: boolean;
  viewMode: "today" | "history";
  pastEntries: any[];
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onNavigateDay: (direction: number) => void;
  onEmergencyPress: () => void;
  onViewModeChange: () => void;
}

const JournalHeader: React.FC<JournalHeaderProps> = ({
  currentDate,
  isToday,
  canGoForward,
  viewMode,
  pastEntries,
  fadeAnim,
  slideAnim,
  onNavigateDay,
  onEmergencyPress,
  onViewModeChange,
}) => {
  return (
    <Animated.View
      style={[
        styles.headerContainer,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.mainRow}>
        {/* Left Action - Emergency */}
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onEmergencyPress();
          }}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="lifebuoy" size={20} color="#EF4444" />
        </TouchableOpacity>

        {/* Center Content */}
        <View style={styles.centerContent}>
          <Text style={styles.title}>Journal</Text>

          {viewMode === "today" && (
            <View style={styles.dateRow}>
              <TouchableOpacity
                style={styles.navButton}
                onPress={() => {
                  onNavigateDay(-1);
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name="chevron-left"
                  size={20}
                  color="rgba(255, 255, 255, 0.8)"
                />
              </TouchableOpacity>

              <View style={styles.dateContainer}>
                <Text style={styles.dateText}>
                  {currentDate.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </Text>
                {isToday && <View style={styles.todayIndicator} />}
              </View>

              <TouchableOpacity
                style={[
                  styles.navButton,
                  !canGoForward && styles.navButtonDisabled,
                ]}
                onPress={() => {
                  if (canGoForward) {
                    onNavigateDay(1);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }
                }}
                disabled={!canGoForward}
                activeOpacity={canGoForward ? 0.7 : 1}
              >
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={20}
                  color={
                    canGoForward
                      ? "rgba(255, 255, 255, 0.8)"
                      : "rgba(255, 255, 255, 0.3)"
                  }
                />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Right Action - View Mode Toggle */}
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onViewModeChange();
          }}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name={viewMode === "today" ? "history" : "pencil"}
            size={20}
            color="rgba(59, 130, 246, 0.8)"
          />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(59, 130, 246, 0.1)",
  },
  mainRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 4,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  navButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  dateContainer: {
    alignItems: "center",
    position: "relative",
  },
  dateText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.9)",
    fontWeight: "500",
  },
  todayIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#3B82F6",
    marginTop: 2,
  },
});

export default JournalHeader;
