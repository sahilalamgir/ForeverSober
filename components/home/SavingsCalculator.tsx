import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TouchableOpacity,
  Animated,
  TextInput,
  StyleSheet,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";

export const SavingsCalculator: React.FC = () => {
  const [sobrietyStartTime, setSobrietyStartTime] = useState<Date | null>(null);
  const [costPerDrink, setCostPerDrink] = useState(12); // Default $12 per drink
  const [drinksPerDay, setDrinksPerDay] = useState(3); // Default 3 drinks per day
  const [showSettings, setShowSettings] = useState(false);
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
      const storedCost = await AsyncStorage.getItem("costPerDrink");
      const storedDrinks = await AsyncStorage.getItem("drinksPerDay");

      if (storedCost) setCostPerDrink(parseFloat(storedCost));
      if (storedDrinks) setDrinksPerDay(parseInt(storedDrinks));
    } catch (error) {
      console.error("Error loading savings settings:", error);
    }
  };

  const saveSavingsSettings = async () => {
    try {
      await AsyncStorage.setItem("costPerDrink", costPerDrink.toString());
      await AsyncStorage.setItem("drinksPerDay", drinksPerDay.toString());
    } catch (error) {
      console.error("Error saving settings:", error);
    }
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

  const { days, hours, minutes, totalSaved } = calculateSavings();

  const shimmerOpacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.7, 1],
  });

  return (
    <Animated.View
      style={[styles.savingsCard, { transform: [{ scale: pulseAnim }] }]}
    >
      <LinearGradient
        colors={["rgba(16, 185, 129, 0.2)", "rgba(16, 185, 129, 0.1)"]}
        style={styles.savingsGradient}
      >
        <View style={styles.savingsHeader}>
          <View style={styles.savingsIconContainer}>
            <MaterialCommunityIcons
              name="piggy-bank"
              size={28}
              color="#10B981"
            />
          </View>
          <ThemedText style={styles.savingsTitle}>Money Saved</ThemedText>
          <TouchableOpacity
            style={styles.savingsSettingsButton}
            onPress={() => setShowSettings(!showSettings)}
          >
            <MaterialCommunityIcons name="cog" size={20} color="#10B981" />
          </TouchableOpacity>
        </View>

        <Animated.View
          style={[styles.savingsAmountContainer, { opacity: shimmerOpacity }]}
        >
          <ThemedText style={styles.savingsCurrency}>$</ThemedText>
          <ThemedText style={styles.savingsAmount}>
            {totalSaved.toFixed(0)}
          </ThemedText>
        </Animated.View>

        <ThemedText style={styles.savingsDescription}>
          in {days} days of sobriety
        </ThemedText>

        {showSettings && (
          <View style={styles.savingsSettings}>
            <View style={styles.savingsSettingRow}>
              <ThemedText style={styles.savingsSettingLabel}>
                Cost per drink:
              </ThemedText>
              <TextInput
                style={styles.savingsSettingInput}
                value={`$${costPerDrink}`}
                onChangeText={(text) => {
                  const num = parseFloat(text.replace("$", "")) || 0;
                  setCostPerDrink(num);
                }}
                onBlur={saveSavingsSettings}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.savingsSettingRow}>
              <ThemedText style={styles.savingsSettingLabel}>
                Drinks per day:
              </ThemedText>
              <TextInput
                style={styles.savingsSettingInput}
                value={drinksPerDay.toString()}
                onChangeText={(text) => {
                  const num = parseInt(text) || 0;
                  setDrinksPerDay(num);
                }}
                onBlur={saveSavingsSettings}
                keyboardType="numeric"
              />
            </View>
          </View>
        )}
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  savingsCard: {
    marginBottom: 32,
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 15,
  },
  savingsGradient: {
    padding: 32,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
  },
  savingsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  savingsIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.4)",
  },
  savingsTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    flex: 1,
    marginLeft: 16,
  },
  savingsSettingsButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
  },
  savingsAmountContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
    justifyContent: "center",
    minHeight: 80,
  },
  savingsCurrency: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "bold",
    marginRight: 2,
    lineHeight: 32,
  },
  savingsAmount: {
    fontSize: 40,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "bold",
    textShadowColor: "rgba(16, 185, 129, 0.5)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    lineHeight: 48,
  },
  savingsDescription: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    fontWeight: "500",
  },
  savingsSettings: {
    marginTop: 20,
    padding: 20,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
  },
  savingsSettingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  savingsSettingLabel: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    flex: 1,
  },
  savingsSettingInput: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.4)",
    borderRadius: 8,
    padding: 8,
    textAlign: "center",
    minWidth: 80,
  },
});
