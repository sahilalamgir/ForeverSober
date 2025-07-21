import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  Modal,
  BackHandler,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ThemedText } from "./ThemedText";

const { width } = Dimensions.get("window");

export interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: "default" | "cancel" | "destructive";
}

export interface CustomAlertProps {
  visible: boolean;
  title: string;
  message?: string;
  buttons?: AlertButton[];
  type?: "success" | "error" | "warning" | "info" | "confirm";
  onClose?: () => void;
}

export const CustomAlert: React.FC<CustomAlertProps> = ({
  visible,
  title,
  message,
  buttons = [{ text: "OK", style: "default" }],
  type = "info",
  onClose,
}) => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [slideAnim] = useState(new Animated.Value(50));

  useEffect(() => {
    if (visible) {
      // Haptic feedback
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      // Entrance animations
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Handle Android back button
      const backHandler = BackHandler.addEventListener("hardwareBackPress", () => {
        handleClose();
        return true;
      });

      return () => backHandler.remove();
    } else {
      // Reset animations
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.8);
      slideAnim.setValue(50);
    }
  }, [visible]);

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose?.();
  };

  const handleButtonPress = (button: AlertButton) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    button.onPress?.();
    if (!button.onPress) {
      handleClose();
    }
  };

  const getAlertConfig = () => {
    switch (type) {
      case "success":
        return {
          icon: "check-circle",
          iconColor: "#10B981",
          gradientColors: ["rgba(16, 185, 129, 0.15)", "rgba(16, 185, 129, 0.05)"],
          borderColor: "rgba(16, 185, 129, 0.3)",
        };
      case "error":
        return {
          icon: "alert-circle",
          iconColor: "#EF4444",
          gradientColors: ["rgba(239, 68, 68, 0.15)", "rgba(239, 68, 68, 0.05)"],
          borderColor: "rgba(239, 68, 68, 0.3)",
        };
      case "warning":
        return {
          icon: "alert",
          iconColor: "#F59E0B",
          gradientColors: ["rgba(245, 158, 11, 0.15)", "rgba(245, 158, 11, 0.05)"],
          borderColor: "rgba(245, 158, 11, 0.3)",
        };
      case "confirm":
        return {
          icon: "help-circle",
          iconColor: "#8B5CF6",
          gradientColors: ["rgba(139, 92, 246, 0.15)", "rgba(139, 92, 246, 0.05)"],
          borderColor: "rgba(139, 92, 246, 0.3)",
        };
      default: // info
        return {
          icon: "information",
          iconColor: "#3B82F6",
          gradientColors: ["rgba(59, 130, 246, 0.15)", "rgba(59, 130, 246, 0.05)"],
          borderColor: "rgba(59, 130, 246, 0.3)",
        };
    }
  };

  const config = getAlertConfig();

  const getButtonStyle = (buttonStyle: string) => {
    switch (buttonStyle) {
      case "destructive":
        return {
          colors: ["#EF4444", "#DC2626"],
          textColor: "#FFFFFF",
        };
      case "cancel":
        return {
          colors: ["rgba(255, 255, 255, 0.12)", "rgba(255, 255, 255, 0.08)"],
          textColor: "#D1D5DB",
        };
      default:
        return {
          colors: ["#3B82F6", "#2563EB"],
          textColor: "#FFFFFF",
        };
    }
  };

  return (
    <Modal visible={visible} transparent={true} animationType="none">
      <View style={styles.overlay}>
        {/* Background Blur Effect */}
        <LinearGradient
          colors={["rgba(0, 0, 0, 0.6)", "rgba(0, 0, 0, 0.8)"]}
          style={StyleSheet.absoluteFill}
        />

        {/* Alert Container */}
        <Animated.View
          style={[
            styles.alertContainer,
            {
              opacity: fadeAnim,
              transform: [
                { scale: scaleAnim },
                { translateY: slideAnim },
              ],
            },
          ]}
        >
          {/* Alert Content */}
          <LinearGradient
            colors={["rgba(15, 23, 42, 0.98)", "rgba(30, 41, 59, 0.95)"]}
            style={[styles.alertContent, { borderColor: config.borderColor }]}
          >
            {/* Background Pattern */}
            <LinearGradient
              colors={config.gradientColors}
              style={styles.backgroundPattern}
            />

            {/* Icon */}
            <View style={[styles.iconContainer, { backgroundColor: `${config.iconColor}25` }]}>
              <MaterialCommunityIcons
                name={config.icon as any}
                size={36}
                color={config.iconColor}
              />
            </View>

            {/* Title */}
            <ThemedText style={styles.alertTitle}>{title}</ThemedText>

            {/* Message */}
            {message && (
              <ThemedText style={styles.alertMessage}>{message}</ThemedText>
            )}

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              {buttons.map((button, index) => {
                const buttonConfig = getButtonStyle(button.style || "default");
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.alertButton,
                      buttons.length === 1 && styles.singleButton,
                    ]}
                    onPress={() => handleButtonPress(button)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={buttonConfig.colors}
                      style={styles.buttonGradient}
                    >
                      <ThemedText
                        style={[
                          styles.buttonText,
                          { color: buttonConfig.textColor },
                        ]}
                      >
                        {button.text}
                      </ThemedText>
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </View>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
};

// Hook for easy usage
export const useCustomAlert = () => {
  const [alertConfig, setAlertConfig] = useState<CustomAlertProps | null>(null);

  const showAlert = (config: Omit<CustomAlertProps, "visible" | "onClose">) => {
    setAlertConfig({
      ...config,
      visible: true,
      onClose: () => setAlertConfig(null),
    });
  };

  const hideAlert = () => {
    setAlertConfig(null);
  };

  const AlertComponent = alertConfig ? (
    <CustomAlert {...alertConfig} />
  ) : null;

  return {
    showAlert,
    hideAlert,
    AlertComponent,
  };
};

// Utility functions to replace Alert.alert
export const showCustomAlert = (
  title: string,
  message?: string,
  buttons?: AlertButton[],
  type?: "success" | "error" | "warning" | "info" | "confirm"
) => {
  // This would need to be implemented with a global state management solution
  // For now, we'll provide the component and hook for individual usage
  console.log("Custom Alert:", { title, message, buttons, type });
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  alertContainer: {
    width: "100%",
    maxWidth: 360,
  },
  alertContent: {
    backgroundColor: "rgba(15, 23, 42, 0.98)",
    borderRadius: 28,
    padding: 36,
    alignItems: "center",
    borderWidth: 1.5,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 25,
    position: "relative",
    overflow: "hidden",
  },
  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.7,
  },
  iconContainer: {
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 2.5,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  alertTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 16,
    letterSpacing: -0.5,
    lineHeight: 30,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  alertMessage: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 26,
    letterSpacing: 0.2,
    marginBottom: 32,
    paddingHorizontal: 12,
    opacity: 0.95,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 16,
    width: "100%",
  },
  alertButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  singleButton: {
    flex: 1,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  buttonText: {
    fontSize: 17,
    fontFamily: "Geologica",
    fontWeight: "700",
    letterSpacing: 0.3,
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
}); 