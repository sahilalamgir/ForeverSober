import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

interface WelcomeScreenProps {
  onGenerateTasks: () => void;
  buttonScale: Animated.Value;
  fadeAnim?: Animated.Value;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onGenerateTasks,
  buttonScale,
  fadeAnim,
}) => {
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

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          fadeAnim && {
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0],
                }),
              },
            ],
          },
        ]}
      >
        {/* Main Content Area */}
        <View style={styles.mainContent}>
          {/* Icon Section */}
          <View style={styles.iconSection}>
            <View style={styles.iconWrapper}>
              <LinearGradient
                colors={[
                  "rgba(59, 130, 246, 0.4)",
                  "rgba(59, 130, 246, 0.2)",
                  "rgba(59, 130, 246, 0.1)",
                ]}
                style={styles.iconGlow}
              />
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons
                  name="target"
                  size={56}
                  color="#3B82F6"
                />
              </View>
            </View>
          </View>

          {/* Text Section */}
          <View style={styles.textSection}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.subtitle}>Ready to be productive?</Text>
            <Text style={styles.motivationalMessage}>
              {getMotivationalMessage()}
            </Text>
          </View>

          {/* Date Section */}
          <View style={styles.dateSection}>
            <Text style={styles.dateText}>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </Text>
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <Text style={styles.ctaText}>
            Let's create your personalized daily tasks
          </Text>

          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity
              style={styles.generateButton}
              onPress={onGenerateTasks}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#3B82F6", "#2563EB", "#1D4ED8"]}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <MaterialCommunityIcons
                  name="auto-fix"
                  size={22}
                  color="#FFFFFF"
                />
                <Text style={styles.buttonText}>Generate Today's Tasks</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
    minHeight: height * 0.8,
  },
  content: {
    flex: 1,
    width: "100%",
    maxWidth: 400,
    justifyContent: "space-between",
    alignItems: "center",
  },
  mainContent: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
  },
  iconSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  iconWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  iconGlow: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    top: -20,
    left: -20,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
  },
  textSection: {
    alignItems: "center",
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  greeting: {
    fontSize: 36,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  subtitle: {
    fontSize: 20,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 12,
    opacity: 0.9,
  },
  motivationalMessage: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  dateSection: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  dateText: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    textAlign: "center",
    fontWeight: "600",
  },
  bottomSection: {
    width: "100%",
    alignItems: "center",
    paddingBottom: 60,
    gap: 24,
  },
  ctaText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 22,
    fontWeight: "500",
    paddingHorizontal: 30,
  },
  generateButton: {
    width: width * 0.85,
    height: 58,
    borderRadius: 29,
    marginBottom: 60,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    borderRadius: 29,
    paddingHorizontal: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "RethinkSans",
    fontWeight: "700",
    letterSpacing: 0.5,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default WelcomeScreen;
