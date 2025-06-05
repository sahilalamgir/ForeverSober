import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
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
          transform: [
            {
              translateY: slideAnim.interpolate({
                inputRange: [0, 50],
                outputRange: [-30, 0],
              }),
            },
          ],
        },
      ]}
      pointerEvents="box-none"
    >
      <LinearGradient
        colors={[
          "rgba(0, 0, 0, 0.98)",
          "rgba(10, 15, 28, 0.96)",
          "rgba(30, 58, 138, 0.94)",
          "rgba(59, 130, 246, 0.92)",
        ]}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        pointerEvents="box-none"
      >
        <Animated.View
          style={[
            styles.mainRow,
            {
              transform: [
                {
                  scale: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.95, 1],
                  }),
                },
              ],
            },
          ]}
          pointerEvents="box-none"
        >
          {/* Left Action */}
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onEmergencyPress();
            }}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons name="lifebuoy" size={16} color="#EF4444" />
          </TouchableOpacity>

          {/* Center Content */}
          <Animated.View
            style={[
              styles.centerContent,
              {
                opacity: fadeAnim,
              },
            ]}
            pointerEvents="box-none"
          >
            <Text style={styles.title}>Journal</Text>

            {viewMode === "today" && (
              <Animated.View
                style={[
                  styles.dateRow,
                  {
                    transform: [
                      {
                        translateX: slideAnim.interpolate({
                          inputRange: [0, 50],
                          outputRange: [-20, 0],
                        }),
                      },
                    ],
                  },
                ]}
                pointerEvents="box-none"
              >
                <TouchableOpacity
                  style={styles.navButton}
                  onPress={() => {
                    onNavigateDay(-1);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  activeOpacity={0.7}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <MaterialCommunityIcons
                    name="chevron-left"
                    size={14}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>

                <View style={styles.dateContainer}>
                  <Text style={styles.dateText}>
                    {currentDate.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </Text>
                  {isToday && (
                    <Animated.View
                      style={[
                        styles.todayDot,
                        {
                          opacity: fadeAnim,
                          transform: [{ scale: fadeAnim }],
                        },
                      ]}
                    />
                  )}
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
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={14}
                    color={canGoForward ? "#FFFFFF" : "#6B7280"}
                  />
                </TouchableOpacity>
              </Animated.View>
            )}
          </Animated.View>

          {/* Right Action */}
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onViewModeChange();
            }}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons
              name={viewMode === "today" ? "history" : "pencil"}
              size={16}
              color="#3B82F6"
            />
          </TouchableOpacity>
        </Animated.View>

        {/* Week Dots */}
        {viewMode === "today" && (
          <Animated.View
            style={[
              styles.weekRow,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: slideAnim.interpolate({
                      inputRange: [0, 50],
                      outputRange: [15, 0],
                    }),
                  },
                ],
              },
            ]}
            pointerEvents="box-none"
          >
            {Array.from({ length: 7 }, (_, index) => {
              const date = new Date(currentDate);
              date.setDate(currentDate.getDate() - 3 + index);
              const isSelected =
                date.toDateString() === currentDate.toDateString();
              const isCurrentDay =
                date.toDateString() === new Date().toDateString();
              const hasEntry = pastEntries.some(
                (entry) => entry.date === date.toDateString()
              );
              const isFuture = date > new Date();

              return (
                <Animated.View
                  key={index}
                  style={{
                    transform: [
                      {
                        scale: fadeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.7, 1],
                        }),
                      },
                    ],
                  }}
                >
                  <TouchableOpacity
                    style={[
                      styles.weekDot,
                      isSelected && styles.weekDotSelected,
                      isCurrentDay && !isSelected && styles.weekDotToday,
                      isFuture && styles.weekDotDisabled,
                    ]}
                    onPress={() => {
                      if (!isFuture) {
                        onNavigateDay(index - 3);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      }
                    }}
                    disabled={isFuture}
                    activeOpacity={isFuture ? 1 : 0.7}
                    hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                  >
                    <Text
                      style={[
                        styles.weekDotText,
                        isSelected && styles.weekDotTextSelected,
                        isFuture && styles.weekDotTextDisabled,
                      ]}
                    >
                      {date.getDate()}
                    </Text>
                    {hasEntry && !isSelected && (
                      <Animated.View
                        style={[
                          styles.entryDot,
                          {
                            opacity: fadeAnim,
                            transform: [{ scale: fadeAnim }],
                          },
                        ]}
                      />
                    )}
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </Animated.View>
        )}
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "transparent",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    marginTop: 40,
    paddingTop: 8,
    zIndex: 1000,
    position: "relative",
  },
  headerGradient: {
    paddingBottom: 8,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingTop: 4,
    zIndex: 1000,
    borderBottomWidth: 2,
    borderBottomColor: "rgba(59, 130, 246, 0.4)",
  },
  mainRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.08)",
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    minHeight: 50,
    zIndex: 1001,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 8,
    zIndex: 1003,
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 16,
    zIndex: 1001,
  },
  title: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    gap: 8,
    zIndex: 1002,
  },
  navButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    zIndex: 1003,
    elevation: 6,
  },
  navButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.4,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    minWidth: 70,
    zIndex: 1001,
  },
  dateText: {
    fontSize: 12,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  todayDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: "#10B981",
    marginLeft: 6,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  weekRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 8,
    paddingBottom: 12,
    backgroundColor: "rgba(255, 255, 255, 0.01)",
    zIndex: 1001,
  },
  weekDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 4,
    zIndex: 1003,
  },
  weekDotSelected: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
    transform: [{ scale: 1.1 }],
  },
  weekDotToday: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  weekDotDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderColor: "rgba(255, 255, 255, 0.05)",
    opacity: 0.5,
  },
  weekDotText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  weekDotTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  weekDotTextDisabled: {
    color: "#6B7280",
  },
  entryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F59E0B",
    position: "absolute",
    right: 2,
    top: 2,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default JournalHeader;
