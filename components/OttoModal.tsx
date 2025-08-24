import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  Modal,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ThemedText } from "./ThemedText";

const { height, width } = Dimensions.get("window");

interface OttoModalProps {
  visible: boolean;
  onClose: () => void;
  imageSource: any; // Image source (require() result)
  title: string;
  message: string;
  buttonText?: string;
  buttonIcon?: string;
  onButtonPress?: () => void; // Custom button action
  showCancelButton?: boolean; // Show a cancel button for confirmations
}

export const OttoModal = ({
  visible,
  onClose,
  imageSource,
  title,
  message,
  buttonText = "Continue",
  buttonIcon = "check",
  onButtonPress,
  showCancelButton = false,
}: OttoModalProps) => {
  const [glowAnimation] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      // Start entrance animations
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();

      // Start gentle glow animation
      const glowLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnimation, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnimation, {
            toValue: 0,
            duration: 3000,
            useNativeDriver: true,
          }),
        ])
      );
      glowLoop.start();

      return () => glowLoop.stop();
    } else {
      // Reset animations when modal closes
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.8);
      glowAnimation.setValue(0);
    }
  }, [visible]);

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
  };

  const handleButtonPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (onButtonPress) {
      onButtonPress();
    } else {
      onClose();
    }
  };

  const glowOpacity = glowAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <Modal visible={visible} transparent animationType="none">
      <View style={styles.modalOverlay}>
        {/* Background Gradients */}
        <LinearGradient
          colors={["#0A0F1C", "#0F172A", "#1E293B"]}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.1)",
            "transparent",
            "rgba(16, 185, 129, 0.1)",
          ]}
          style={StyleSheet.absoluteFill}
        />

        <SafeAreaView style={styles.modalSafeArea} edges={["top", "bottom"]}>
          <Animated.View
            style={[
              styles.modalContent,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            {/* Otto Image */}
            <View style={styles.imageContainer}>
              <Image source={imageSource} style={styles.ottoImage} />
            </View>

            {/* Title */}
            <ThemedText style={styles.modalTitle}>{title}</ThemedText>

            {/* Message */}
            <ThemedText style={styles.message}>{message}</ThemedText>

            {/* Action Buttons */}
            {showCancelButton ? (
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={[styles.actionButton, { flex: 1 }]}
                  onPress={handleClose}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={["#6B7280", "#4B5563"]}
                    style={styles.buttonGradient}
                  >
                    <MaterialCommunityIcons
                      name="close"
                      size={20}
                      color="#FFFFFF"
                    />
                    <ThemedText style={styles.buttonText}>Cancel</ThemedText>
                  </LinearGradient>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.actionButton, { flex: 1 }]}
                  onPress={handleButtonPress}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={["#EF4444", "#DC2626"]}
                    style={styles.buttonGradient}
                  >
                    <MaterialCommunityIcons
                      name={buttonIcon as any}
                      size={20}
                      color="#FFFFFF"
                    />
                    <ThemedText style={styles.buttonText}>{buttonText}</ThemedText>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleButtonPress}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#3B82F6", "#2563EB"]}
                  style={styles.buttonGradient}
                >
                  <MaterialCommunityIcons
                    name={buttonIcon as any}
                    size={20}
                    color="#FFFFFF"
                  />
                  <ThemedText style={styles.buttonText}>{buttonText}</ThemedText>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </Animated.View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalSafeArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  modalContent: {
    backgroundColor: "rgba(15, 23, 42, 0.98)",
    borderRadius: 24,
    width: "100%",
    maxWidth: 380,
    maxHeight: "85%",
    padding: 28,
    alignItems: "center",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 16,
    position: "relative",
  },
  imageGlow: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    top: -10,
    left: -10,
  },
  ottoImage: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  modalTitle: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    marginBottom: 20,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  messageContainer: {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    borderRadius: 16,
    padding: 18,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.25)",
    width: "100%",
    alignItems: "center",
  },
  message: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E2E8F0",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 24,
    letterSpacing: 0.3,
    marginBottom: 32,
    paddingHorizontal: 8,
    opacity: 0.9,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  actionButton: {
    width: "100%",
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
  },
  buttonText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});