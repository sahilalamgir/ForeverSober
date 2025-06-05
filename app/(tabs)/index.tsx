import { StyleSheet, View, ScrollView } from "react-native";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "@/contexts/AuthContext";
import { PanicButton } from "@/components/PanicButton";

// Import new modular components
import { WelcomeHeader } from "@/components/home/WelcomeHeader";
import { SobrietyTimer } from "@/components/home/SobrietyTimer";
import { SavingsCalculator } from "@/components/home/SavingsCalculator";
import { FeaturesGrid } from "@/components/home/FeaturesGrid";
import { ContinueRecoveryButton } from "@/components/home/ContinueRecoveryButton";
import { FloatingParticles } from "@/components/home/FloatingParticles";

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Black Background with Recovery Gradient */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.15)",
          "rgba(0, 0, 0, 0.95)",
          "rgba(59, 130, 246, 0.1)",
          "rgba(0, 0, 0, 1)",
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Enhanced floating particles */}
      <FloatingParticles />

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "left", "right", "bottom"]}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <WelcomeHeader userName={user?.name} />

          {/* Sobriety Timer */}
          <SobrietyTimer />

          {/* Savings Calculator */}
          <SavingsCalculator />

          {/* Recovery Features Grid */}
          <FeaturesGrid />

          {/* Start Journey Button */}
          <ContinueRecoveryButton />
        </ScrollView>
      </SafeAreaView>

      {/* Panic Button Component */}
      <PanicButton />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
});
