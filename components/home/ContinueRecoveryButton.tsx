import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  Animated,
  Alert,
  StyleSheet,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

export const ContinueRecoveryButton: React.FC = () => {
  const [buttonScale] = useState(() => new Animated.Value(1));

  const handleStartJourney = () => {
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.96,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // TODO: Navigate to recovery journey/tracking screen
    Alert.alert(
      "Coming Soon",
      "Recovery tracking features are being developed!"
    );
  };

  return (
    <View style={styles.buttonContainer}>
      <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
        <TouchableOpacity
          onPress={handleStartJourney}
          style={styles.journeyButton}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#3B82F6", "#2563EB", "#1D4ED8"]}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.buttonContent}>
              <View style={styles.buttonIconContainer}>
                <MaterialCommunityIcons
                  name="glass-cocktail-off"
                  size={20}
                  color="#FFFFFF"
                />
              </View>
              <ThemedText style={styles.buttonText}>
                Continue My Recovery
              </ThemedText>
              <View style={styles.arrowContainer}>
                <MaterialCommunityIcons
                  name="arrow-right"
                  size={18}
                  color="#FFFFFF"
                />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Button description */}
      <ThemedText style={styles.buttonDescription}>
        Track your progress and celebrate every milestone
      </ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 20,
  },
  journeyButton: {
    width: "100%",
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
    marginBottom: 8,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "Geologica",
    fontWeight: "bold",
    letterSpacing: 0.3,
  },
  buttonIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  arrowContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonDescription: {
    color: "#9CA3AF",
    fontSize: 12,
    fontFamily: "RethinkSans",
    textAlign: "center",
    opacity: 0.8,
    fontWeight: "500",
  },
});
