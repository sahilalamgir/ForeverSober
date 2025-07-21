import { StyleSheet, View, ScrollView, Dimensions, TouchableOpacity, Alert, Modal, TextInput } from "react-native";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";
import { InlinePanicButton } from "@/components/InlinePanicButton";
import { useState, useEffect, useRef } from "react";
import { Animated } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { MotivationModal } from "@/components/MotivationModal";
import { useAlert } from "@/components/AlertProvider";

// Import existing components
import { WelcomeHeader } from "@/components/home/WelcomeHeader";
import { FloatingParticles } from "@/components/home/FloatingParticles";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const { user } = useAuth();
  const { showAlert, hideAlert } = useAlert();
  const [sobrietyStartTime, setSobrietyStartTime] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [costPerDrink, setCostPerDrink] = useState(12);
  const [drinksPerDay, setDrinksPerDay] = useState(3);
  const [showMotivationModal, setShowMotivationModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [tempCostPerDrink, setTempCostPerDrink] = useState(12);
  const [tempDrinksPerDay, setTempDrinksPerDay] = useState(3);
  const [isLoading, setIsLoading] = useState(true);
  
  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const resetButtonScale = useRef(new Animated.Value(1)).current;
  const motivationButtonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadData();
    
    // Staggered entrance animations
    Animated.stagger(200, [
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Update time every second
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const [sobrietyTime, savedCost, savedDrinks] = await Promise.all([
        AsyncStorage.getItem("sobrietyStartTime"),
        AsyncStorage.getItem("costPerDrink"),
        AsyncStorage.getItem("drinksPerDay"),
      ]);

      if (sobrietyTime) {
        setSobrietyStartTime(new Date(sobrietyTime));
      } else {
        const now = new Date();
        setSobrietyStartTime(now);
        await AsyncStorage.setItem("sobrietyStartTime", now.toISOString());
      }

      if (savedCost) {
        const cost = parseFloat(savedCost);
        setCostPerDrink(cost);
        setTempCostPerDrink(cost);
      }
      if (savedDrinks) {
        const drinks = parseInt(savedDrinks);
        setDrinksPerDay(drinks);
        setTempDrinksPerDay(drinks);
      }
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetSobrietyTimer = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    showAlert({
      title: "🔄 Reset Your Journey",
      message: "This will reset your sobriety timer to start fresh. Your commitment to recovery continues, and every new beginning is a chance to succeed.",
      type: "confirm",
      buttons: [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Reset Timer",
          style: "destructive",
          onPress: async () => {
            try {
              const now = new Date();
              setSobrietyStartTime(now);
              await AsyncStorage.setItem("sobrietyStartTime", now.toISOString());

              // Button animation
              Animated.sequence([
                Animated.timing(resetButtonScale, {
                  toValue: 0.92,
                  duration: 150,
                  useNativeDriver: true,
                }),
                Animated.spring(resetButtonScale, {
                  toValue: 1,
                  friction: 4,
                  tension: 100,
                  useNativeDriver: true,
                }),
              ]).start();

              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              hideAlert?.();
            } catch (error) {
              console.error("Error resetting timer:", error);
              showAlert({
                title: "Error",
                message: "Failed to reset timer. Please try again.",
                type: "error",
                buttons: [{ text: "OK", style: "default" }],
              });
            }
          },
        },
      ],
    });
  };

  const handleMotivationPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    Animated.sequence([
      Animated.timing(motivationButtonScale, {
        toValue: 0.92,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.spring(motivationButtonScale, {
        toValue: 1,
        friction: 4,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setShowMotivationModal(true);
  };

  const handleSettingsPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTempCostPerDrink(costPerDrink);
    setTempDrinksPerDay(drinksPerDay);
    setShowSettingsModal(true);
  };

  const handleSaveSettings = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await AsyncStorage.setItem("costPerDrink", tempCostPerDrink.toString());
      await AsyncStorage.setItem("drinksPerDay", tempDrinksPerDay.toString());
      setCostPerDrink(tempCostPerDrink);
      setDrinksPerDay(tempDrinksPerDay);
      setShowSettingsModal(false);
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.error("Error saving settings:", error);
      Alert.alert("Error", "Failed to save settings. Please try again.");
    }
  };

  const getTimeDifference = () => {
    if (!sobrietyStartTime) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    
    const diff = currentTime.getTime() - sobrietyStartTime.getTime();
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
    };
  };

  const calculateSavings = () => {
    if (!sobrietyStartTime) return 0;
    
    const diff = currentTime.getTime() - sobrietyStartTime.getTime();
    const days = diff / (1000 * 60 * 60 * 24);
    const totalDrinksAvoided = days * drinksPerDay;
    return totalDrinksAvoided * costPerDrink;
  };

  const { days, hours, minutes, seconds } = getTimeDifference();
  const totalSaved = calculateSavings();

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Modern Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={["#0A0F1C", "#0F172A", "#1E293B", "#000000"]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Subtle floating particles */}
      <FloatingParticles />

      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right", "bottom"]}>
        {/* Header */}
        <WelcomeHeader />

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View 
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Hero Stats Section */}
            <View style={styles.heroSection}>
              <LinearGradient
                colors={[
                  "rgba(255, 255, 255, 0.08)",
                  "rgba(59, 130, 246, 0.12)",
                  "rgba(255, 255, 255, 0.04)",
                ]}
                style={styles.heroCard}
              >
                {/* Main Timer Display */}
                <View style={styles.timerSection}>
                  <View style={styles.timerHeader}>
                    <MaterialCommunityIcons name="heart-pulse" size={24} color="#3B82F6" />
                    <ThemedText style={styles.timerTitle}>Sober Journey</ThemedText>
                  </View>
                  
                  <View style={styles.mainTimer}>
                    <View style={styles.daysContainer}>
                      <ThemedText style={styles.daysNumber}>{days}</ThemedText>
                      <ThemedText style={styles.daysLabel}>Days Clean</ThemedText>
                    </View>
                    
                    <View style={styles.timeDetails}>
                      <View style={styles.timeUnit}>
                        <ThemedText style={styles.timeNumber}>{hours.toString().padStart(2, "0")}</ThemedText>
                        <ThemedText style={styles.timeLabel}>HRS</ThemedText>
                      </View>
                      <ThemedText style={styles.timeSeparator}>:</ThemedText>
                      <View style={styles.timeUnit}>
                        <ThemedText style={styles.timeNumber}>{minutes.toString().padStart(2, "0")}</ThemedText>
                        <ThemedText style={styles.timeLabel}>MIN</ThemedText>
                      </View>
                      <ThemedText style={styles.timeSeparator}>:</ThemedText>
                      <View style={styles.timeUnit}>
                        <ThemedText style={styles.timeNumber}>{seconds.toString().padStart(2, "0")}</ThemedText>
                        <ThemedText style={styles.timeLabel}>SEC</ThemedText>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Savings Display */}
                <View style={styles.savingsSection}>
                  <View style={styles.savingsHeader}>
                    <MaterialCommunityIcons name="piggy-bank" size={20} color="#10B981" />
                    <ThemedText style={styles.savingsTitle}>Money Saved</ThemedText>
                    <TouchableOpacity
                      style={styles.savingsSettingsButton}
                      onPress={handleSettingsPress}
                    >
                      <MaterialCommunityIcons name="cog" size={16} color="#10B981" />
                    </TouchableOpacity>
                  </View>
                  
                  <View style={styles.savingsAmount}>
                    <ThemedText style={styles.savingsCurrency}>$</ThemedText>
                    <ThemedText style={styles.savingsNumber}>{totalSaved.toFixed(0)}</ThemedText>
                  </View>
                  <ThemedText style={styles.savingsSubtext}>
                    from avoiding {Math.floor(calculateSavings() / costPerDrink)} drinks
                  </ThemedText>
                </View>
              </LinearGradient>
            </View>

            {/* Quick Stats Grid */}
            <View style={styles.statsGrid}>
              <StatCard
                icon="calendar-check"
                title={`${Math.floor((currentTime.getTime() - (sobrietyStartTime?.getTime() || 0)) / (1000 * 60 * 60))}`}
                subtitle="Hours Sober"
                color="#8B5CF6"
              />
              <StatCard
                icon="glass-cocktail-off"
                title={`${Math.floor(calculateSavings() / costPerDrink)}`}
                subtitle="Drinks Avoided"
                color="#F59E0B"
              />
            </View>

            {/* Action Buttons */}
            <View style={styles.actionsGrid}>
              <Animated.View style={{ transform: [{ scale: resetButtonScale }], flex: 1 }}>
                <ActionButton
                  icon="refresh"
                  title="Reset Timer"
                  subtitle="Start over"
                  color="#EF4444"
                  onPress={resetSobrietyTimer}
                />
              </Animated.View>
              <Animated.View style={{ transform: [{ scale: motivationButtonScale }], flex: 1 }}>
                <ActionButton
                  icon="heart"
                  title="Get Motivated"
                  subtitle="Daily inspiration"
                  color="#EC4899"
                  onPress={handleMotivationPress}
                />
              </Animated.View>
            </View>

            {/* Emergency Section */}
            <InlinePanicButton />

            {/* Bottom Spacer */}
            <View style={styles.bottomSpacer} />
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      {/* Motivation Modal */}
      <MotivationModal
        visible={showMotivationModal}
        onClose={() => setShowMotivationModal(false)}
      />

      {/* Settings Modal */}
      <Modal
        visible={showSettingsModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSettingsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <LinearGradient
              colors={[
                "rgba(16, 185, 129, 0.15)",
                "rgba(16, 185, 129, 0.08)", 
                "rgba(16, 185, 129, 0.05)"
              ]}
              style={styles.modalGradient}
            >
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <View style={styles.modalIconContainer}>
                  <MaterialCommunityIcons name="piggy-bank" size={24} color="#10B981" />
                </View>
                <ThemedText style={styles.modalTitle}>Savings Calculator</ThemedText>
                <TouchableOpacity
                  style={styles.modalCloseButton}
                  onPress={() => setShowSettingsModal(false)}
                >
                  <MaterialCommunityIcons name="close" size={20} color="#9CA3AF" />
                </TouchableOpacity>
              </View>

              <ThemedText style={styles.modalSubtitle}>
                Customize your savings calculation to see how much money you're saving by staying sober.
              </ThemedText>

              {/* Settings Form */}
              <View style={styles.settingsForm}>
                <View style={styles.settingRow}>
                  <View style={styles.settingLabelContainer}>
                    <View style={styles.settingIconContainer}>
                      <MaterialCommunityIcons name="cash" size={18} color="#10B981" />
                    </View>
                    <View>
                      <ThemedText style={styles.settingLabel}>Cost per drink</ThemedText>
                      <ThemedText style={styles.settingDescription}>Average price you paid</ThemedText>
                    </View>
                  </View>
                  <View style={styles.inputContainer}>
                    <ThemedText style={styles.currencySymbol}>$</ThemedText>
                    <TextInput
                      style={styles.settingInput}
                      value={tempCostPerDrink.toString()}
                      onChangeText={(text) => {
                        const num = parseFloat(text) || 0;
                        setTempCostPerDrink(num);
                      }}
                      keyboardType="numeric"
                      placeholder="12"
                      placeholderTextColor="#6B7280"
                    />
                  </View>
                </View>

                <View style={styles.settingRow}>
                  <View style={styles.settingLabelContainer}>
                    <View style={styles.settingIconContainer}>
                      <MaterialCommunityIcons name="glass-cocktail" size={18} color="#10B981" />
                    </View>
                    <View>
                      <ThemedText style={styles.settingLabel}>Drinks per day</ThemedText>
                      <ThemedText style={styles.settingDescription}>Your typical consumption</ThemedText>
                    </View>
                  </View>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={[styles.settingInput, { paddingLeft: 16 }]}
                      value={tempDrinksPerDay.toString()}
                      onChangeText={(text) => {
                        const num = parseInt(text) || 0;
                        setTempDrinksPerDay(num);
                      }}
                      keyboardType="numeric"
                      placeholder="3"
                      placeholderTextColor="#6B7280"
                    />
                  </View>
                </View>
              </View>

              {/* Preview */}
              <View style={styles.previewContainer}>
                <ThemedText style={styles.previewLabel}>Preview</ThemedText>
                <ThemedText style={styles.previewText}>
                  At ${tempCostPerDrink}/drink × {tempDrinksPerDay} drinks/day = ${(tempCostPerDrink * tempDrinksPerDay).toFixed(0)}/day saved
                </ThemedText>
              </View>

              {/* Action Buttons */}
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setShowSettingsModal(false)}
                >
                  <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity style={styles.saveButton} onPress={handleSaveSettings}>
                  <LinearGradient colors={["#10B981", "#059669"]} style={styles.saveButtonGradient}>
                    <MaterialCommunityIcons name="check" size={18} color="#FFFFFF" />
                    <ThemedText style={styles.saveButtonText}>Save Changes</ThemedText>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

// Component for individual stat cards
function StatCard({ icon, title, subtitle, color }: {
  icon: string;
  title: string;
  subtitle: string;
  color: string;
}) {
  return (
    <View style={styles.statCard}>
      <LinearGradient
        colors={[
          `${color}20`,
          `${color}10`,
          `${color}05`,
        ]}
        style={styles.statCardGradient}
      >
        <View style={[styles.statIcon, { backgroundColor: `${color}20` }]}>
          <MaterialCommunityIcons name={icon as any} size={20} color={color} />
        </View>
        <ThemedText style={styles.statTitle}>{title}</ThemedText>
        <ThemedText style={styles.statSubtitle}>{subtitle}</ThemedText>
      </LinearGradient>
    </View>
  );
}

// Component for action buttons
function ActionButton({ icon, title, subtitle, color, onPress }: {
  icon: string;
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.actionButton} onPress={onPress} activeOpacity={0.7}>
      <LinearGradient
        colors={[
          `${color}15`,
          `${color}08`,
          `${color}03`,
        ]}
        style={styles.actionButtonGradient}
      >
        <View style={[styles.actionIcon, { backgroundColor: `${color}20` }]}>
          <MaterialCommunityIcons name={icon as any} size={18} color={color} />
        </View>
        <View style={styles.actionText}>
          <ThemedText style={styles.actionTitle}>{title}</ThemedText>
          <ThemedText style={styles.actionSubtitle}>{subtitle}</ThemedText>
        </View>
      </LinearGradient>
    </TouchableOpacity>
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
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 120,
  },
  content: {
    gap: 20,
  },

  // Hero Section
  heroSection: {
    marginBottom: 8,
  },
  heroCard: {
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.15)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 12,
  },

  // Timer Section
  timerSection: {
    marginBottom: 20,
  },
  timerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    gap: 12,
  },
  timerTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: -0.8,
    textTransform: "uppercase",
  },
  mainTimer: {
    alignItems: "center",
    gap: 20,
  },
  daysContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  daysNumber: {
    fontSize: 64,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "900",
    lineHeight: 68,
    textShadowColor: "rgba(59, 130, 246, 0.4)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
    letterSpacing: -2,
  },
  daysLabel: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#60A5FA",
    fontWeight: "700",
    letterSpacing: 3,
    textTransform: "uppercase",
    marginTop: 6,
  },
  timeDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  timeUnit: {
    alignItems: "center",
    minWidth: 50,
  },
  timeNumber: {
    fontSize: 28,
    fontFamily: "Geologica",
    color: "#60A5FA",
    fontWeight: "600",
    lineHeight: 32,
  },
  timeLabel: {
    fontSize: 10,
    fontFamily: "RethinkSans",
    color: "#6B7280",
    fontWeight: "600",
    letterSpacing: 1,
    marginTop: 2,
  },
  timeSeparator: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "rgba(96, 165, 250, 0.4)",
    fontWeight: "300",
    marginBottom: 8,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    marginVertical: 20,
    borderRadius: 0.5,
  },

  // Savings Section
  savingsSection: {
    alignItems: "center",
  },
  savingsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  savingsTitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    opacity: 0.9,
  },
  savingsAmount: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  savingsCurrency: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "600",
    opacity: 0.8,
  },
  savingsNumber: {
    fontSize: 36,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "700",
    lineHeight: 40,
  },

  // Stats Grid
  statsGrid: {
    flexDirection: "row",
    gap: 16,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
  },
  statCardGradient: {
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  statTitle: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 4,
  },
  statSubtitle: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
  },

  // Actions Grid
  actionsGrid: {
    flexDirection: "row",
    gap: 16,
  },
  actionButton: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
  },
  actionButtonGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  actionText: {
    alignItems: "center",
  },
  actionTitle: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "400",
    textAlign: "center",
  },

  // Bottom Spacer
  bottomSpacer: {
    height: 40,
  },

  // Savings Settings Button
  savingsSettingsButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    marginLeft: 8,
  },

  // Savings Subtext
  savingsSubtext: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#6B7280",
    textAlign: "center",
    marginTop: 8,
    fontWeight: "500",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  modalContent: {
    width: "100%",
    maxWidth: 380,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 20,
  },
  modalGradient: {
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    position: "relative",
  },
  modalIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
  },
  modalTitle: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    letterSpacing: -0.5,
    flex: 1,
  },
  modalSubtitle: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    lineHeight: 22,
    marginBottom: 28,
    fontWeight: "400",
  },
  modalCloseButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(156, 163, 175, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(156, 163, 175, 0.15)",
  },
  settingsForm: {
    gap: 24,
    marginBottom: 28,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  settingLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  settingIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#6B7280",
    fontWeight: "400",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    overflow: "hidden",
    minWidth: 90,
  },
  currencySymbol: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "700",
    paddingLeft: 12,
  },
  settingInput: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    padding: 12,
    textAlign: "center",
    minWidth: 60,
  },
  previewContainer: {
    backgroundColor: "rgba(16, 185, 129, 0.08)",
    borderRadius: 16,
    padding: 20,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.15)",
  },
  previewLabel: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "700",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  previewText: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    lineHeight: 22,
    fontWeight: "500",
  },
  modalActions: {
    flexDirection: "row",
    gap: 16,
  },
  cancelButton: {
    flex: 1,
    height: 52,
    backgroundColor: "rgba(156, 163, 175, 0.1)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(156, 163, 175, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#9CA3AF",
    fontWeight: "600",
  },
  saveButton: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  saveButtonGradient: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
