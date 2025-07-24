import React, { useEffect, useRef } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Image,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

const { width, height } = Dimensions.get("window");

interface EmotionalUXModalProps {
  visible: boolean;
  mood: number;
  cravingLevel: number;
  drinksToday: number;
  onClose: () => void;
}

// Helper function to categorize craving level
const getCravingCategory = (cravingLevel: number): "low" | "high" => {
  // None (1) or Mild (2) = low
  // Moderate (3), Strong (4), Intense (5) = high
  return cravingLevel <= 2 ? "low" : "high";
};

// Helper function to categorize mood
const getMoodCategory = (mood: number): "great_good" | "okay" | "low_sad" => {
  if (mood >= 4) return "great_good"; // Great (5) or Good (4)
  if (mood === 3) return "okay"; // Okay (3)
  return "low_sad"; // Low (2) or Sad (1)
};

// Function to get the appropriate message
const getMessage = (mood: number, cravingLevel: number, drinksToday: number): string => {
  const moodCategory = getMoodCategory(mood);
  const cravingCategory = getCravingCategory(cravingLevel);
  const didDrink = drinksToday > 0;

  if (moodCategory === "great_good") {
    if (cravingCategory === "low" && !didDrink) return "skibidi A";
    if (cravingCategory === "low" && didDrink) return "skibidi B";
    if (cravingCategory === "high" && !didDrink) return "skibidi C";
    if (cravingCategory === "high" && didDrink) return "skibidi D";
  }
  
  if (moodCategory === "okay") {
    if (cravingCategory === "low" && !didDrink) return "skibidi E";
    if (cravingCategory === "low" && didDrink) return "skibidi F";
    if (cravingCategory === "high" && !didDrink) return "skibidi G";
    if (cravingCategory === "high" && didDrink) return "skibidi H";
  }
  
  if (moodCategory === "low_sad") {
    if (cravingCategory === "low" && !didDrink) return "skibidi I";
    if (cravingCategory === "low" && didDrink) return "skibidi J";
    if (cravingCategory === "high" && !didDrink) return "skibidi K";
    if (cravingCategory === "high" && didDrink) return "skibidi L";
  }

  return "skibidi A"; // fallback
};

const EmotionalUXModal: React.FC<EmotionalUXModalProps> = ({
  visible,
  mood,
  cravingLevel,
  drinksToday,
  onClose,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    if (visible) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.3);
      slideAnim.setValue(50);
    }
  }, [visible]);

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.3,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const message = getMessage(mood, cravingLevel, drinksToday);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <Animated.View 
        style={[
          styles.overlay,
          {
            opacity: fadeAnim,
          }
        ]}
      >
        <View style={styles.modalContainer}>
          <Animated.View
            style={[
              styles.modalContent,
              {
                transform: [
                  { scale: scaleAnim },
                  { translateY: slideAnim }
                ],
              },
            ]}
          >
            <LinearGradient
              colors={[
                "rgba(59, 130, 246, 0.15)",
                "rgba(59, 130, 246, 0.08)",
                "rgba(0, 0, 0, 0.95)",
              ]}
              style={styles.gradient}
            >
              {/* Close Button */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleClose}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons name="close" size={24} color="#9CA3AF" />
              </TouchableOpacity>

              {/* Otto Image */}
              <View style={styles.ottoContainer}>
                <Image
                  source={require("@/assets/images/otto-neutral.png")}
                  style={styles.ottoImage}
                  resizeMode="contain"
                />
              </View>

              {/* Message Text */}
              <View style={styles.messageContainer}>
                <Text style={styles.messageText}>
                  {message}
                </Text>
              </View>

              {/* Continue Button */}
              <TouchableOpacity
                style={styles.continueButton}
                onPress={handleClose}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#3B82F6", "#1D4ED8"]}
                  style={styles.continueButtonGradient}
                >
                  <Text style={styles.continueButtonText}>Continue</Text>
                  <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>
        </View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: width * 0.9,
    maxWidth: 400,
    alignItems: "center",
  },
  modalContent: {
    width: "100%",
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 25,
    elevation: 25,
  },
  gradient: {
    padding: 32,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(156, 163, 175, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(156, 163, 175, 0.2)",
    zIndex: 10,
  },
  ottoContainer: {
    alignItems: "center",
    marginBottom: 32,
    marginTop: 16,
  },
  ottoImage: {
    width: 150,
    height: 150,
  },
  messageContainer: {
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  messageText: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "500",
  },
  continueButton: {
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  continueButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 32,
    gap: 8,
  },
  continueButtonText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
});

export default EmotionalUXModal;