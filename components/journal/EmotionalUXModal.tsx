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

// Function to get the appropriate otto image
const getOttoImage = (mood: number, cravingLevel: number, drinksToday: number) => {
  const moodCategory = getMoodCategory(mood);
  const cravingCategory = getCravingCategory(cravingLevel);
  const didDrink = drinksToday > 0;

  // Build the image filename: otto-xyz
  let x: string, y: string, z: string;

  // x: mood category
  if (moodCategory === "great_good") x = "h";
  else if (moodCategory === "okay") x = "o"; 
  else x = "l"; // low_sad

  // y: craving category
  y = cravingCategory === "high" ? "h" : "l";

  // z: drinking status
  z = didDrink ? "y" : "n";

  const imageName = `otto-${x}${y}${z}`;
  
  // Map to the actual require statements
  const imageMap: { [key: string]: any } = {
    "otto-hln": require("@/assets/images/otto-hln.png"),
    "otto-hly": require("@/assets/images/otto-hly.png"),
    "otto-hhn": require("@/assets/images/otto-hhn.png"),
    "otto-hhy": require("@/assets/images/otto-hhy.png"),
    "otto-oln": require("@/assets/images/otto-oln.png"),
    "otto-oly": require("@/assets/images/otto-oly.png"),
    "otto-ohn": require("@/assets/images/otto-ohn.png"),
    "otto-ohy": require("@/assets/images/otto-ohy.png"),
    "otto-lln": require("@/assets/images/otto-lln.png"),
    "otto-lly": require("@/assets/images/otto-lly.png"),
    "otto-lhn": require("@/assets/images/otto-lhn.png"),
    "otto-lhy": require("@/assets/images/otto-lhy.png"),
  };

  return imageMap[imageName] || require("@/assets/images/otto-neutral.png");
};

// Function to get the appropriate message
const getMessage = (mood: number, cravingLevel: number, drinksToday: number): string => {
  const moodCategory = getMoodCategory(mood);
  const cravingCategory = getCravingCategory(cravingLevel);
  const didDrink = drinksToday > 0;

  if (moodCategory === "great_good") {
    if (cravingCategory === "low" && !didDrink) return "Wonderful! Your positive energy and minimal cravings show your recovery strength is growing stronger each day.";
    if (cravingCategory === "low" && didDrink) return "Even great days sometimes have bumps. Your low cravings show you're still on track—this is just data, not defeat.";
    if (cravingCategory === "high" && !didDrink) return "Strong cravings during good times? You're proving you can stay sober even when challenged. That's true resilience!";
    if (cravingCategory === "high" && didDrink) return "High mood, strong cravings, and a drink happened. You're human. What matters now is getting back to your recovery path.";
  }
  
  if (moodCategory === "okay") {
    if (cravingCategory === "low" && !didDrink) return "Steady as she goes! An okay mood with low cravings is actually a very stable place to be in recovery.";
    if (cravingCategory === "low" && didDrink) return "An okay day with minimal cravings, yet you drank. Sometimes it's not about the urge—let's explore what really triggered this.";
    if (cravingCategory === "high" && !didDrink) return "Feeling okay but fighting strong cravings? You're showing incredible strength by not giving in. That's growth!";
    if (cravingCategory === "high" && didDrink) return "Okay mood, high cravings, and you drank. This combination shows cravings can strike anytime. Let's build better coping tools.";
  }
  
  if (moodCategory === "low_sad") {
    if (cravingCategory === "low" && !didDrink) return "Low mood but minimal cravings—and you stayed sober. Even in sadness, you're making healthy choices. That's powerful.";
    if (cravingCategory === "low" && didDrink) return "Sadness can make us seek comfort in old ways, even without strong cravings. Your feelings are valid—let's find healthier comfort.";
    if (cravingCategory === "high" && !didDrink) return "Low mood AND high cravings, but you didn't drink? You're a warrior. This is exactly the kind of victory that defines recovery.";
    if (cravingCategory === "high" && didDrink) return "Tough day with sadness, strong cravings, and you drank. This is the hardest combination—but you're still here, still fighting.";
  }

  return "Every moment in recovery teaches us something. You're exactly where you need to be on this journey."; // fallback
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
                  source={getOttoImage(mood, cravingLevel, drinksToday)}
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