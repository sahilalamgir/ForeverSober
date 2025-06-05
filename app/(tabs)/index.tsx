import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform,
  ActionSheetIOS,
  Alert,
  ScrollView,
  TextInput,
  Modal,
} from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import { useAuth } from "@/contexts/AuthContext";
import { PanicButton } from "@/components/PanicButton";
import { MotivationModal } from "@/components/MotivationModal";

const { height, width } = Dimensions.get("window");

// Enhanced floating particle component for recovery theme
const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 18000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 80,
              duration: 18000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 4000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 4000,
                useNativeDriver: true,
              }),
            ]),
          ]),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 30, -30],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.4, 0.4, 0],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          transform: [{ translateY }, { translateX }, { scale }],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <LinearGradient
        colors={["rgba(59, 130, 246, 0.6)", "rgba(59, 130, 246, 0.2)"]}
        style={styles.particleGradient}
      />
    </Animated.View>
  );
};

// Sobriety Timer Component
const SobrietyTimer = () => {
  const [sobrietyStartTime, setSobrietyStartTime] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const resetButtonScale = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  // Load sobriety start time from storage
  useEffect(() => {
    loadSobrietyStartTime();
  }, []);

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Enhanced animations
  useEffect(() => {
    // Gentle breathing animation for the entire card
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.02,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    );

    // Glow animation for the border
    const glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: false,
        }),
      ])
    );

    // Shimmer animation for the time display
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
    glowAnimation.start();
    shimmerAnimation.start();

    return () => {
      pulseAnimation.stop();
      glowAnimation.stop();
      shimmerAnimation.stop();
    };
  }, []);

  const loadSobrietyStartTime = async () => {
    try {
      const storedTime = await AsyncStorage.getItem("sobrietyStartTime");
      if (storedTime) {
        setSobrietyStartTime(new Date(storedTime));
      } else {
        // If no start time exists, set it to now
        const now = new Date();
        setSobrietyStartTime(now);
        await AsyncStorage.setItem("sobrietyStartTime", now.toISOString());
      }
    } catch (error) {
      console.error("Error loading sobriety start time:", error);
      // Fallback to current time
      const now = new Date();
      setSobrietyStartTime(now);
    } finally {
      setIsLoading(false);
    }
  };

  const resetSobrietyTimer = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    Alert.alert(
      "🔄 Reset Timer",
      "This will reset your sobriety timer. Your journey continues, and every step forward matters.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            try {
              const now = new Date();
              setSobrietyStartTime(now);
              await AsyncStorage.setItem(
                "sobrietyStartTime",
                now.toISOString()
              );

              // Enhanced button press animation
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

              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Success
              );
            } catch (error) {
              console.error("Error resetting sobriety timer:", error);
              Alert.alert("Error", "Failed to reset timer. Please try again.");
            }
          },
        },
      ]
    );
  };

  const getTimeDifference = () => {
    if (!sobrietyStartTime)
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    const diff = currentTime.getTime() - sobrietyStartTime.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  if (isLoading) {
    return (
      <View style={styles.timerCard}>
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.2)",
            "rgba(99, 102, 241, 0.15)",
            "rgba(139, 92, 246, 0.1)",
          ]}
          style={styles.timerGradient}
        >
          <View style={styles.loadingContainer}>
            <View style={styles.loadingIconContainer}>
              <MaterialCommunityIcons
                name="heart-pulse"
                size={40}
                color="#3B82F6"
              />
            </View>
            <ThemedText style={styles.loadingText}>
              Loading your journey...
            </ThemedText>
          </View>
        </LinearGradient>
      </View>
    );
  }

  const { days, hours, minutes, seconds } = getTimeDifference();

  const glowBorderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["rgba(59, 130, 246, 0.4)", "rgba(59, 130, 246, 0.8)"],
  });

  const shimmerOpacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <Animated.View
      style={[styles.timerCard, { transform: [{ scale: pulseAnim }] }]}
    >
      <Animated.View
        style={[styles.glowBorder, { borderColor: glowBorderColor }]}
      >
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.15)",
            "rgba(99, 102, 241, 0.12)",
            "rgba(139, 92, 246, 0.1)",
            "rgba(59, 130, 246, 0.08)",
          ]}
          locations={[0, 0.3, 0.7, 1]}
          style={styles.timerGradient}
        >
          {/* Header Section */}
          <View style={styles.timerHeader}>
            <View style={styles.iconContainer}>
              <LinearGradient
                colors={["rgba(59, 130, 246, 0.3)", "rgba(99, 102, 241, 0.2)"]}
                style={styles.iconGradientBg}
              >
                <MaterialCommunityIcons
                  name="glass-cocktail-off"
                  size={28}
                  color="#3B82F6"
                />
              </LinearGradient>
            </View>
            <View style={styles.headerTextContainer}>
              <ThemedText style={styles.timerTitle}>
                You've been free from alcohol for
              </ThemedText>
            </View>
          </View>

          {/* Time Display Section */}
          <View style={styles.timeDisplayContainer}>
            <Animated.View
              style={[styles.shimmerOverlay, { opacity: shimmerOpacity }]}
            />
            <View style={styles.timeDisplay}>
              <View style={styles.timeUnit}>
                <View style={styles.timeNumberContainer}>
                  <ThemedText style={styles.timeNumber}>{days}</ThemedText>
                </View>
                <ThemedText style={styles.timeLabel}>DAYS</ThemedText>
              </View>

              <View style={styles.timeSeparator}>
                <View style={styles.separatorLine} />
              </View>

              <View style={styles.timeUnit}>
                <View style={styles.timeNumberContainer}>
                  <ThemedText style={styles.timeNumber}>
                    {hours.toString().padStart(2, "0")}
                  </ThemedText>
                </View>
                <ThemedText style={styles.timeLabel}>HOURS</ThemedText>
              </View>

              <View style={styles.timeSeparator}>
                <View style={styles.separatorLine} />
              </View>

              <View style={styles.timeUnit}>
                <View style={styles.timeNumberContainer}>
                  <ThemedText style={styles.timeNumber}>
                    {minutes.toString().padStart(2, "0")}
                  </ThemedText>
                </View>
                <ThemedText style={styles.timeLabel}>MIN</ThemedText>
              </View>

              <View style={styles.timeSeparator}>
                <View style={styles.separatorLine} />
              </View>

              <View style={styles.timeUnit}>
                <View style={styles.timeNumberContainer}>
                  <ThemedText style={styles.timeNumber}>
                    {seconds.toString().padStart(2, "0")}
                  </ThemedText>
                </View>
                <ThemedText style={styles.timeLabel}>SEC</ThemedText>
              </View>
            </View>
          </View>

          {/* Reset Button */}
          <View style={styles.resetButtonContainer}>
            <Animated.View style={{ transform: [{ scale: resetButtonScale }] }}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetSobrietyTimer}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["rgba(239, 68, 68, 0.9)", "rgba(220, 38, 38, 0.9)"]}
                  style={styles.resetButtonGradient}
                >
                  <MaterialCommunityIcons
                    name="refresh"
                    size={16}
                    color="#FFFFFF"
                  />
                  <ThemedText style={styles.resetButtonText}>
                    I Drank
                  </ThemedText>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
};

// Savings Calculator Component
const SavingsCalculator = () => {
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

export default function HomeScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [buttonScale] = useState(() => new Animated.Value(1));
  const [showMotivationModal, setShowMotivationModal] = useState(false);

  const handleStartJourney = () => {
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.96,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // TODO: Navigate to recovery journey/tracking screen
    Alert.alert(
      "Coming Soon",
      "Recovery tracking features are being developed!"
    );
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      await AsyncStorage.removeItem("hasCompletedOnboarding");
      router.replace("/(auth)/sign-up");
    } catch (err) {
      console.error("Error signing out:", err);
      Alert.alert("Error", "Failed to sign out completely. Please try again.");
    }
  };

  const handleSettings = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: [
            "Cancel",
            "Sign Out",
            "Delete Account",
            "Privacy Policy",
            "Terms of Service",
          ],
          cancelButtonIndex: 0,
          destructiveButtonIndex: 2,
        },
        async (buttonIndex) => {
          switch (buttonIndex) {
            case 1:
              handleSignOut();
              break;
            case 2:
              Alert.alert(
                "Delete Account",
                "Are you sure you want to delete your account? This action cannot be undone.",
                [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                      try {
                        await signOut();
                        router.replace("/");
                      } catch (error) {
                        Alert.alert(
                          "Error",
                          "Failed to delete account. Please try again."
                        );
                      }
                    },
                  },
                ]
              );
              break;
            case 3:
              router.push("/(legal)/privacy-policy" as any);
              break;
            case 4:
              router.push("/(legal)/terms-of-service" as any);
              break;
          }
        }
      );
    } else {
      Alert.alert("Settings", "", [
        { text: "Sign Out", onPress: handleSignOut },
        {
          text: "Delete Account",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Delete Account",
              "Are you sure you want to delete your account? This action cannot be undone.",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Delete",
                  style: "destructive",
                  onPress: async () => {
                    try {
                      await signOut();
                      router.replace("/");
                    } catch (error) {
                      Alert.alert(
                        "Error",
                        "Failed to delete account. Please try again."
                      );
                    }
                  },
                },
              ]
            );
          },
        },
        {
          text: "Privacy Policy",
          onPress: () => router.push("/(legal)/privacy-policy" as any),
        },
        {
          text: "Terms of Service",
          onPress: () => router.push("/(legal)/terms-of-service" as any),
        },
        { text: "Cancel", style: "cancel" },
      ]);
    }
  };

  const handleMotivation = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowMotivationModal(true);
  };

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
      <View style={StyleSheet.absoluteFill}>
        {Array.from({ length: 8 }).map((_, index) => (
          <FloatingParticle key={index} delay={index * 2500} />
        ))}
      </View>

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
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <ThemedText style={styles.welcomeText}>Welcome back</ThemedText>
              <ThemedText style={styles.userText}>
                {user?.name || "Ready for freedom?"}
              </ThemedText>
            </View>
            <TouchableOpacity
              style={styles.settingsButton}
              onPress={handleSettings}
            >
              <MaterialCommunityIcons name="cog" size={24} color="#E5E7EB" />
            </TouchableOpacity>
          </View>

          {/* Sobriety Timer */}
          <SobrietyTimer />

          {/* Savings Calculator */}
          <SavingsCalculator />

          {/* Recovery Features Grid */}
          <View style={styles.featuresGrid}>
            <View style={styles.featureRow}>
              <FeatureCard
                icon="chart-line"
                title="Daily Tracking"
                color="#10B981"
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  // Navigate to tracking
                }}
              />
              <FeatureCard
                icon="heart"
                title="Motivation"
                color="#3B82F6"
                onPress={handleMotivation}
              />
            </View>
            <View style={styles.featureRow}>
              <FeatureCard
                icon="meditation"
                title="Wellness Tools"
                color="#8B5CF6"
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  // Navigate to wellness
                }}
              />
              <FeatureCard
                icon="trophy"
                title="Milestones"
                color="#F59E0B"
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  // Navigate to milestones
                }}
              />
            </View>
          </View>

          {/* Start Journey Button */}
          <View style={styles.buttonContainer}>
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity
                onPress={handleStartJourney}
                style={styles.journeyButton}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#3B82F6", "#2563EB", "#1D4ED8"]}
                  style={styles.buttonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.buttonContent}>
                    <View style={styles.buttonIconContainer}>
                      <MaterialCommunityIcons
                        name="glass-cocktail-off"
                        size={20}
                        color="#FFFFFF"
                      />
                    </View>
                    <ThemedText style={styles.buttonText}>
                      Continue My Recovery
                    </ThemedText>
                    <View style={styles.arrowContainer}>
                      <MaterialCommunityIcons
                        name="arrow-right"
                        size={18}
                        color="#FFFFFF"
                      />
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>

            {/* Button description */}
            <ThemedText style={styles.buttonDescription}>
              Track your progress and celebrate every milestone
            </ThemedText>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Panic Button Component */}
      <PanicButton />

      {/* Motivation Modal */}
      <MotivationModal
        visible={showMotivationModal}
        onClose={() => setShowMotivationModal(false)}
      />
    </ThemedView>
  );
}

// Recovery Feature Card Component
function FeatureCard({
  icon,
  title,
  color,
  onPress,
}: {
  icon: string;
  title: string;
  color: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.featureCard}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.featureIconContainer, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={icon as any} size={20} color="#FFFFFF" />
      </View>
      <ThemedText style={styles.featureTitle}>{title}</ThemedText>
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
    padding: 20,
    paddingBottom: 120,
  },
  particle: {
    position: "absolute",
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerLeft: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginBottom: 4,
    fontWeight: "500",
  },
  userText: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  // Sobriety Timer Styles
  timerCard: {
    marginBottom: 32,
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.5,
    shadowRadius: 32,
    elevation: 20,
  },
  glowBorder: {
    borderWidth: 1.5,
    borderColor: "rgba(59, 130, 246, 0.8)",
    borderRadius: 32,
  },
  timerGradient: {
    padding: 32,
    borderRadius: 30,
  },
  timerHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
    gap: 20,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  iconGradientBg: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTextContainer: {
    flex: 1,
  },
  timerTitle: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    lineHeight: 28,
    marginBottom: 10,
  },
  timeDisplayContainer: {
    backgroundColor: "rgba(59, 130, 246, 0.08)",
    borderRadius: 28,
    padding: 24,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.25)",
    position: "relative",
    overflow: "hidden",
  },
  shimmerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(59, 130, 246, 0.05)",
    borderRadius: 28,
  },
  timeDisplay: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 0,
  },
  timeUnit: {
    alignItems: "center",
    flex: 1,
  },
  timeNumberContainer: {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 10,
    minWidth: 66,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  timeNumber: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 26,
  },
  timeLabel: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  timeSeparator: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    height: 40,
  },
  separatorLine: {
    width: 2,
    height: 24,
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    borderRadius: 1,
  },
  resetButtonContainer: {
    alignItems: "center",
  },
  resetButton: {
    borderRadius: 25,
    overflow: "hidden",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  resetButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 28,
    gap: 12,
  },
  resetButtonText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    gap: 16,
  },
  loadingIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  loadingText: {
    fontSize: 17,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  // Features Grid Styles
  featuresGrid: {
    width: "100%",
    gap: 16,
    marginBottom: 40,
  },
  featureRow: {
    flexDirection: "row",
    gap: 16,
  },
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
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 20,
  },
  journeyButton: {
    width: "100%",
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
    marginBottom: 8,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "Geologica",
    fontWeight: "bold",
    letterSpacing: 0.3,
  },
  buttonIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  arrowContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonDescription: {
    color: "#9CA3AF",
    fontSize: 12,
    fontFamily: "RethinkSans",
    textAlign: "center",
    opacity: 0.8,
    fontWeight: "500",
  },
  // Savings Calculator Styles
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
