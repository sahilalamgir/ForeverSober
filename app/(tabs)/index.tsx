import { StyleSheet, View, ScrollView } from "react-native";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "@/contexts/AuthContext";
import { InlinePanicButton } from "@/components/InlinePanicButton";

// Import new modular components
import { WelcomeHeader } from "@/components/home/WelcomeHeader";
import { SobrietyTimer } from "@/components/home/SobrietyTimer";
import { SavingsCalculator } from "@/components/home/SavingsCalculator";
import { FloatingParticles } from "@/components/home/FloatingParticles";

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Premium Layered Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      
      {/* Base Gradient Layer */}
      <LinearGradient
        colors={[
          "#0A0F1C",
          "#0F172A", 
          "#1E293B",
          "#000000",
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Blue Accent Gradient */}
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.15)",
          "rgba(59, 130, 246, 0.05)",
          "rgba(79, 70, 229, 0.08)",
          "rgba(59, 130, 246, 0.03)",
          "transparent",
        ]}
        locations={[0, 0.2, 0.5, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Radial Light Effect */}
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.08)",
          "rgba(59, 130, 246, 0.04)",
          "transparent",
        ]}
        style={[
          StyleSheet.absoluteFill,
          {
            transform: [{ scale: 1.5 }],
          },
        ]}
      />

      {/* Enhanced Floating Particles */}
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
          {/* Clean Header Section */}
          <WelcomeHeader userName={user?.name} />

          {/* Main Content Sections */}
          <View style={styles.mainContent}>
            {/* Sobriety Progress Section */}
            <SobrietyTimer />

            {/* Savings Section */}
            <SavingsCalculator />

            {/* Panic Button Section - Now inline */}
            <InlinePanicButton />
          </View>
        </ScrollView>
      </SafeAreaView>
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
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 40,
  },
  mainContent: {
    gap: 14,
  },
});
