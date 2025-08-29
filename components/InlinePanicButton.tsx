import React, { useState, useRef } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Animated,
  Text,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { PanicButtonModal } from "@/components/PanicButton";

export const InlinePanicButton = () => {
  const [showPanicModal, setShowPanicModal] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Handle panic button press
  const handlePanicPress = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (error) {
      // Haptics not available, continue
    }
    
    // Scale animation for press feedback
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    // Show panic modal
    setShowPanicModal(true);
  };

  // Subtle pulse animation
  React.useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.02,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => {
      pulse.stop();
    };
  }, []);

  return (
    <>
      <Animated.View
        style={[
          styles.panicButtonContainer,
          {
            transform: [{ scale: scaleAnim }, { scale: pulseAnim }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.panicButton}
          onPress={handlePanicPress}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[
              "rgba(239, 68, 68, 0.35)",
              "rgba(239, 68, 68, 0.30)",
              "rgba(239, 68, 68, 0.25)",
            ]}
            style={styles.panicButtonGradient}
          >
            <View style={styles.panicIconContainer}>
              <MaterialCommunityIcons
                name="alert-circle"
                size={24}
                color="#EF4444"
                style={styles.icon}
              />
            </View>
            <Text style={styles.panicButtonText}>
              Panic Button
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Panic Modal */}
      <PanicButtonModal
        visible={showPanicModal}
        onClose={() => setShowPanicModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  panicButtonContainer: {
    marginVertical: 8,
  },
  panicButton: {
    borderRadius: 20,
    overflow: "hidden",
  },
  panicButtonGradient: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.4)",
    borderRadius: 20,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  icon: {
    // No additional shadow needed to match app style
  },
  panicIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(239, 68, 68, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.12)",
  },
  panicButtonText: {
    fontSize: 16,
    fontFamily: 'Geologica',
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
});