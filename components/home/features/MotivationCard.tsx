import React, { useState } from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { MotivationModal } from "@/components/MotivationModal";
import * as Haptics from "expo-haptics";

interface MotivationCardProps {
  onPress?: () => void;
}

export const MotivationCard: React.FC<MotivationCardProps> = ({ onPress }) => {
  const [showMotivationModal, setShowMotivationModal] = useState(false);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowMotivationModal(true);
    onPress?.();
  };

  return (
    <>
      <TouchableOpacity
        style={styles.featureCard}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <View
          style={[styles.featureIconContainer, { backgroundColor: "#3B82F6" }]}
        >
          <MaterialCommunityIcons name="heart" size={20} color="#FFFFFF" />
        </View>
        <ThemedText style={styles.featureTitle}>Motivation</ThemedText>
      </TouchableOpacity>

      {/* Motivation Modal */}
      <MotivationModal
        visible={showMotivationModal}
        onClose={() => setShowMotivationModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  featureCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  featureIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 2,
  },
  featureTitle: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "600",
    textAlign: "center",
  },
});
