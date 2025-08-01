import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TouchableOpacity,
  Animated,
  TextInput,
  StyleSheet,
  Modal,
  Dimensions,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

const { width } = Dimensions.get("window");

export const SavingsCalculator: React.FC = () => {
  const [sobrietyStartTime, setSobrietyStartTime] = useState<Date | null>(null);
  const [costPerDrink, setCostPerDrink] = useState(12); // Default $12 per drink
  const [drinksPerDay, setDrinksPerDay] = useState(3); // Default 3 drinks per day
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [tempCostPerDrink, setTempCostPerDrink] = useState(12);
  const [tempDrinksPerDay, setTempDrinksPerDay] = useState(3);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadSobrietyData();
    loadSavingsSettings();
  }, []);

  useEffect(() => {
    // Gentle breathing animation
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.03,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );

    // Shimmer animation for the money display
    const shimmerAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    );

    pulseAnimation.start();
    shimmerAnimation.start();

    return () => {
      pulseAnimation.stop();
      shimmerAnimation.stop();
    };
  }, []);

  const loadSobrietyData = async () => {
    try {
      const storedTime = await AsyncStorage.getItem("sobrietyStartTime");
      if (storedTime) {
        setSobrietyStartTime(new Date(storedTime));
      }
    } catch (error) {
      console.error("Error loading sobriety start time:", error);
    }
  };

  const loadSavingsSettings = async () => {
    try {
      // Load from onboarding data
      const onboardingData = await AsyncStorage.getItem("onboardingAnswers");
      
      if (onboardingData) {
        const parsed = JSON.parse(onboardingData);
        
        if (parsed.costPerDrink) {
          const cost = parseFloat(parsed.costPerDrink);
          setCostPerDrink(cost);
          setTempCostPerDrink(cost);
        }
        
        if (parsed.drinksPerWeek) {
          const drinksPerWeek = parseFloat(parsed.drinksPerWeek);
          const drinksPerDay = drinksPerWeek / 7; // Convert weekly to daily for display
          setDrinksPerDay(drinksPerDay);
          setTempDrinksPerDay(drinksPerDay);
        }
      }
    } catch (error) {
      console.error("Error loading savings settings:", error);
    }
  };

  const saveSavingsSettings = async (cost: number, drinksPerDay: number) => {
    try {
      // Convert daily back to weekly for storage
      const drinksPerWeek = drinksPerDay * 7;
      
      // Get existing onboarding data
      const existingData = await AsyncStorage.getItem("onboardingAnswers");
      const parsed = existingData ? JSON.parse(existingData) : {};
      
      // Update with new values
      parsed.costPerDrink = cost.toString();
      parsed.drinksPerWeek = drinksPerWeek.toString();
      
      // Save back to onboarding data
      await AsyncStorage.setItem("onboardingAnswers", JSON.stringify(parsed));
      
      setCostPerDrink(cost);
      setDrinksPerDay(drinksPerDay);
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  const handleOpenSettings = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTempCostPerDrink(costPerDrink);
    setTempDrinksPerDay(drinksPerDay);
    setShowSettingsModal(true);
  };

  const handleSaveSettings = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await saveSavingsSettings(tempCostPerDrink, tempDrinksPerDay);
    setShowSettingsModal(false);
  };

  const handleCancelSettings = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTempCostPerDrink(costPerDrink);
    setTempDrinksPerDay(drinksPerDay);
    setShowSettingsModal(false);
  };

  const calculateSavings = () => {
    if (!sobrietyStartTime)
      return { days: 0, hours: 0, minutes: 0, totalSaved: 0 };

    const now = new Date();
    const timeDiff = now.getTime() - sobrietyStartTime.getTime();

    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));

    const totalDrinksAvoided =
      days * drinksPerDay + (hours / 24) * drinksPerDay;
    const totalSaved = totalDrinksAvoided * costPerDrink;

    return { days, hours, minutes, totalSaved };
  };

  const { days, totalSaved } = calculateSavings();

  return (
    <>
      <Animated.View
        style={[styles.savingsCard, { transform: [{ scale: pulseAnim }] }]}
      >
        <LinearGradient
          colors={[
            "rgba(255, 255, 255, 0.05)",
            "rgba(16, 185, 129, 0.08)",
            "rgba(255, 255, 255, 0.02)",
          ]}
          style={styles.savingsGradient}
        >
          <View style={styles.savingsHeader}>
            <MaterialCommunityIcons
              name="piggy-bank"
              size={22}
              color="#10B981"
            />
            <ThemedText style={styles.savingsTitle}>Money Saved</ThemedText>
            <TouchableOpacity
              style={styles.savingsSettingsButton}
              onPress={handleOpenSettings}
            >
              <MaterialCommunityIcons name="cog" size={18} color="#10B981" />
            </TouchableOpacity>
          </View>

          <View style={styles.savingsAmountContainer}>
            <ThemedText style={styles.savingsCurrency}>$</ThemedText>
            <ThemedText style={styles.savingsAmount}>
              {totalSaved.toFixed(0)}
            </ThemedText>
          </View>

          <ThemedText style={styles.savingsDescription}>
            saved in {days} days
          </ThemedText>
        </LinearGradient>
      </Animated.View>

      {/* Settings Modal */}
      <Modal
        visible={showSettingsModal}
        transparent
        animationType="fade"
        onRequestClose={handleCancelSettings}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <LinearGradient
              colors={["#0D4D3A", "#0F5A42", "#10604A", "#0B3D2E"]}
              style={styles.modalGradient}
            >
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <MaterialCommunityIcons
                  name="piggy-bank"
                  size={24}
                  color="#10B981"
                />
                <ThemedText style={styles.modalTitle}>
                  Savings Settings
                </ThemedText>
                <TouchableOpacity
                  style={styles.modalCloseButton}
                  onPress={handleCancelSettings}
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={20}
                    color="#9CA3AF"
                  />
                </TouchableOpacity>
              </View>

              {/* Settings Form */}
              <View style={styles.settingsForm}>
                <View style={styles.settingRow}>
                  <View style={styles.settingLabelContainer}>
                    <MaterialCommunityIcons
                      name="cash"
                      size={18}
                      color="#10B981"
                    />
                    <ThemedText style={styles.settingLabel}>
                      Cost per drink
                    </ThemedText>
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
                      placeholderTextColor="#9CA3AF"
                    />
                  </View>
                </View>

                <View style={styles.settingRow}>
                  <View style={styles.settingLabelContainer}>
                    <MaterialCommunityIcons
                      name="glass-cocktail"
                      size={18}
                      color="#10B981"
                    />
                    <ThemedText style={styles.settingLabel}>
                      Drinks per day
                    </ThemedText>
                  </View>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={[styles.settingInput, { paddingLeft: 16 }]}
                      value={tempDrinksPerDay.toString()}
                      onChangeText={(text) => {
                        const num = parseFloat(text) || 0;
                        setTempDrinksPerDay(num);
                      }}
                      keyboardType="numeric"
                      placeholder="3"
                      placeholderTextColor="#9CA3AF"
                    />
                  </View>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelSettings}
                >
                  <ThemedText style={styles.cancelButtonText}>
                    Cancel
                  </ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSaveSettings}
                >
                  <LinearGradient
                    colors={["#10B981", "#059669"]}
                    style={styles.saveButtonGradient}
                  >
                    <MaterialCommunityIcons
                      name="check"
                      size={18}
                      color="#FFFFFF"
                    />
                    <ThemedText style={styles.saveButtonText}>
                      Save Changes
                    </ThemedText>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  savingsCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  savingsGradient: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.15)",
  },
  savingsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    gap: 10,
  },
  savingsTitle: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
    opacity: 0.9,
  },
  savingsSettingsButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
    position: "absolute",
    right: 0,
  },
  savingsAmountContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  savingsCurrency: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "600",
    marginRight: 3,
    opacity: 0.8,
  },
  savingsAmount: {
    fontSize: 40,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "600",
    lineHeight: 44,
  },
  savingsDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "rgba(156, 163, 175, 0.8)",
    textAlign: "center",
    fontWeight: "500",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: "100%",
    maxWidth: 350,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  modalGradient: {
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    position: "relative",
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginLeft: 8,
  },
  modalCloseButton: {
    position: "absolute",
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(156, 163, 175, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(156, 163, 175, 0.2)",
  },
  settingsForm: {
    gap: 20,
    marginBottom: 24,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  settingLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 8,
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
    overflow: "hidden",
  },
  currencySymbol: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "600",
    paddingLeft: 12,
  },
  settingInput: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "500",
    padding: 12,
    textAlign: "center",
    minWidth: 80,
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    height: 48,
    backgroundColor: "rgba(156, 163, 175, 0.1)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(156, 163, 175, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#9CA3AF",
    fontWeight: "600",
  },
  saveButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  saveButtonGradient: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  saveButtonText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
