import React from "react";
import { View, StyleSheet } from "react-native";
import { DailyTrackingCard } from "./features/DailyTrackingCard";
import { MotivationCard } from "./features/MotivationCard";
import { WellnessToolsCard } from "./features/WellnessToolsCard";
import { MilestonesCard } from "./features/MilestonesCard";

export const FeaturesGrid: React.FC = () => {
  return (
    <View style={styles.featuresGrid}>
      <View style={styles.featureRow}>
        <DailyTrackingCard
          onPress={() => {
            // Navigate to tracking
          }}
        />
        <MotivationCard />
      </View>
      <View style={styles.featureRow}>
        <WellnessToolsCard
          onPress={() => {
            // Navigate to wellness
          }}
        />
        <MilestonesCard
          onPress={() => {
            // Navigate to milestones
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  featuresGrid: {
    width: "100%",
    gap: 12,
    marginBottom: 16,
  },
  featureRow: {
    flexDirection: "row",
    gap: 12,
  },
});
