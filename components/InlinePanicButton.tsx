import React, { useState, useRef } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Animated,
  Text,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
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
          <MaterialCommunityIcons
            name="alert-circle"
            size={24}
            color="#EF4444"
            style={styles.icon}
          />
          <Text style={styles.panicButtonText}>
            Panic Button
          </Text>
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
    marginTop: 8,
    marginBottom: 16,
  },
  panicButton: {
    borderWidth: 2,
    borderColor: '#EF4444',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    // No additional shadow needed to match app style
  },
  panicButtonText: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#EF4444',
    textAlign: 'center',
  },
});