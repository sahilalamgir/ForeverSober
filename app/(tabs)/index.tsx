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
import { OttoModal } from "@/components/OttoModal";

// Import existing components
import { WelcomeHeader } from "@/components/home/WelcomeHeader";
import { FloatingParticles } from "@/components/home/FloatingParticles";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const { user } = useAuth();
  const [sobrietyStartTime, setSobrietyStartTime] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [costPerDrink, setCostPerDrink] = useState(12);
  const [drinksPerDay, setDrinksPerDay] = useState(3);
  const [showMotivationModal, setShowMotivationModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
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
    setShowResetModal(true);
  };

  const handleResetConfirm = async () => {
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
      setShowResetModal(false);
    } catch (error) {
      console.error("Error resetting timer:", error);
      Alert.alert("Error", "Failed to reset timer. Please try again.");
    }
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
            {/* Celebration Badge */}
            <View style={styles.celebrationBadge}>
              <LinearGradient
                colors={["rgba(16, 185, 129, 0.2)", "rgba(34, 197, 94, 0.15)", "rgba(16, 185, 129, 0.1)"]}
                style={styles.badgeGradient}
              >
                <MaterialCommunityIcons name="trophy" size={20} color="#10B981" />
                <ThemedText style={styles.badgeText}>
                  {days === 0 ? "Starting Your Journey" : 
                   days === 1 ? "First Day Strong!" :
                   days < 7 ? "Building Momentum" :
                   days < 30 ? "Week Champion" :
                   days < 90 ? "Month Warrior" :
                   days < 365 ? "Quarter Legend" : "Year Hero"}
                </ThemedText>
              </LinearGradient>
            </View>

            {/* Main Timer Card */}
            <View style={styles.timerCard}>
              <LinearGradient
                colors={[
                  "rgba(59, 130, 246, 0.15)",
                  "rgba(99, 102, 241, 0.12)",
                  "rgba(59, 130, 246, 0.08)",
                ]}
                style={styles.timerCardGradient}
              >
                <View style={styles.timerHeader}>
                  <MaterialCommunityIcons name="heart-pulse" size={28} color="#3B82F6" />
                  <ThemedText style={styles.timerTitle}>Sober Journey</ThemedText>
                </View>
                
                {/* Central Days Display */}
                <View style={styles.centralTimer}>
                  <View style={styles.daysDisplay}>
                    <ThemedText style={styles.daysNumber}>{days}</ThemedText>
                    <ThemedText style={styles.daysLabel}>DAYS CLEAN</ThemedText>
                  </View>
                  
                  {/* Time Units */}
                  <View style={styles.timeUnits}>
                    <View style={styles.timeUnit}>
                      <ThemedText style={styles.timeValue}>{hours.toString().padStart(2, "0")}</ThemedText>
                      <ThemedText style={styles.unitLabel}>HOURS</ThemedText>
                    </View>
                    <View style={styles.timeDivider} />
                    <View style={styles.timeUnit}>
                      <ThemedText style={styles.timeValue}>{minutes.toString().padStart(2, "0")}</ThemedText>
                      <ThemedText style={styles.unitLabel}>MINUTES</ThemedText>
                    </View>
                    <View style={styles.timeDivider} />
                    <View style={styles.timeUnit}>
                      <ThemedText style={styles.timeValue}>{seconds.toString().padStart(2, "0")}</ThemedText>
                      <ThemedText style={styles.unitLabel}>SECONDS</ThemedText>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Quick Actions Grid (moved to top) */}
            <View style={styles.achievementsGrid}>
              <Animated.View style={{ transform: [{ scale: motivationButtonScale }], flex: 1 }}>
                <AchievementActionCard
                  icon="heart"
                  title="Motivation"
                  color="#EC4899"
                  onPress={handleMotivationPress}
                />
              </Animated.View>
              <Animated.View style={{ transform: [{ scale: resetButtonScale }], flex: 1 }}>
                <AchievementActionCard
                  icon="refresh"
                  title="Reset Timer"
                  color="#EF4444"
                  onPress={resetSobrietyTimer}
                />
              </Animated.View>
            </View>

            {/* Achievements Grid */}
            <View style={styles.achievementsGrid}>
              <AchievementCard
                icon="piggy-bank"
                value={`$${totalSaved.toFixed(0)}`}
                label="Money Saved"
                color="#10B981"
                onPress={handleSettingsPress}
                hasSettings
              />
              <AchievementCard
                icon="glass-cocktail-off"
                value={`${Math.floor(calculateSavings() / costPerDrink)}`}
                label="Drinks Avoided"
                color="#F59E0B"
              />
            </View>

            {/* Emergency Action */}
            <View style={styles.emergencySection}>
              <InlinePanicButton />
            </View>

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

      {/* Reset Timer Modal */}
      <OttoModal
        visible={showResetModal}
        onClose={() => setShowResetModal(false)}
        imageSource={require("@/assets/images/otto-reset.png")}
        title="Reset Timer"
        message="Timer restarted. This isn't failure—it's data. Let's transform insights into momentum."
        buttonText="Reset"
        buttonIcon="refresh"
        showCancelButton={true}
        onButtonPress={handleResetConfirm}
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

// Achievement Card Component
function AchievementCard({ icon, value, label, color, onPress, hasSettings }: {
  icon: string;
  value: string;
  label: string;
  color: string;
  onPress?: () => void;
  hasSettings?: boolean;
}) {
  return (
    <TouchableOpacity 
      style={styles.achievementCard} 
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress}
    >
      <LinearGradient
        colors={[
          `${color}20`,
          `${color}10`,
          `${color}08`,
        ]}
        style={styles.achievementGradient}
      >
        <View style={hasSettings ? styles.achievementHeader : styles.achievementHeaderCentered}>
          <View style={[styles.achievementIcon, { backgroundColor: `${color}25` }]}>
            <MaterialCommunityIcons name={icon as any} size={24} color={color} />
          </View>
          {hasSettings && (
            <TouchableOpacity style={styles.settingsIcon} onPress={onPress}>
              <MaterialCommunityIcons name="cog" size={16} color={color} />
            </TouchableOpacity>
          )}
        </View>
        <ThemedText style={[styles.achievementValue, { color }]}>{value}</ThemedText>
        <ThemedText style={styles.achievementLabel}>{label}</ThemedText>
      </LinearGradient>
    </TouchableOpacity>
  );
}

// Achievement Action Card Component (for action buttons in achievement grid format)
function AchievementActionCard({ icon, title, color, onPress }: {
  icon: string;
  title: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity 
      style={styles.achievementCard} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <LinearGradient
        colors={[
          `${color}20`,
          `${color}10`,
          `${color}08`,
        ]}
        style={styles.achievementActionGradient}
      >
        <View style={[styles.achievementActionIcon, { backgroundColor: `${color}25` }]}>
          <MaterialCommunityIcons name={icon as any} size={20} color={color} />
        </View>
        <ThemedText style={styles.achievementActionTitle}>{title}</ThemedText>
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
    paddingBottom: 20,
  },
  content: {
    gap: 24,
  },

  // Celebration Badge
  celebrationBadge: {
    marginBottom: 12,
  },
  badgeGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    gap: 8,
  },
  badgeText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "700",
    letterSpacing: -0.3,
  },

  // Main Timer Card
  timerCard: {
    marginBottom: 8,
  },
  timerCardGradient: {
    borderRadius: 28,
    padding: 32,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 16,
  },
  timerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    gap: 12,
  },
  timerTitle: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    letterSpacing: -0.8,
  },

  // Central Timer Display
  centralTimer: {
    alignItems: "center",
    gap: 24,
  },
  daysDisplay: {
    alignItems: "center",
    marginBottom: 8,
  },
  daysNumber: {
    fontSize: 76,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "900",
    lineHeight: 80,
    textShadowColor: "rgba(59, 130, 246, 0.5)",
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
    letterSpacing: -3,
  },
  daysLabel: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#60A5FA",
    fontWeight: "700",
    letterSpacing: 4,
    textTransform: "uppercase",
    marginTop: 8,
  },
  
  // Time Units Row
  timeUnits: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  timeUnit: {
    alignItems: "center",
    minWidth: 60,
  },
  timeValue: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#93C5FD",
    fontWeight: "700",
    lineHeight: 28,
  },
  unitLabel: {
    fontSize: 10,
    fontFamily: "RethinkSans",
    color: "#64748B",
    fontWeight: "600",
    letterSpacing: 1.5,
    marginTop: 4,
  },
  timeDivider: {
    width: 2,
    height: 32,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    borderRadius: 1,
  },

  // Achievements Grid
  achievementsGrid: {
    flexDirection: "row",
    gap: 16,
  },
  achievementCard: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  achievementGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 20,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  achievementHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  achievementHeaderCentered: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  settingsIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  achievementValue: {
    fontSize: 28,
    fontFamily: "Geologica",
    fontWeight: "800",
    marginBottom: 6,
    textAlign: "center",
    lineHeight: 32,
    paddingTop: 2,
  },
  achievementLabel: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    letterSpacing: -0.2,
  },
  achievementActionTitle: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: -0.3,
    flex: 1,
  },
  achievementActionGradient: {
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 20,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  achievementActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },

  // Emergency Section
  emergencySection: {
    marginVertical: 8,
  },


  // Bottom Spacer
  bottomSpacer: {
    height: 40,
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
