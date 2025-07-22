import { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  Image,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import * as StoreReview from "expo-store-review";
import { useOnboarding } from "@/contexts/OnboardingContext";

const { height } = Dimensions.get("window");

export default function RatingScreen() {
  const router = useRouter();
  const { setIsOnboarded } = useOnboarding();
  const [canContinue, setCanContinue] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const bubbleAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0.875)).current; // Start at 7/8

  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(bubbleAnim, {
        toValue: 1,
        duration: 1200,
        delay: 500,
        useNativeDriver: true,
      }),
    ]).start();

    // Show rating popup immediately
    showRatingPopup();
    
    // Enable continue button after 1 second
    const enableContinueTimer = setTimeout(() => {
      setCanContinue(true);
    }, 1000);

    return () => clearTimeout(enableContinueTimer);
  }, [bubbleAnim, fadeAnim, slideAnim]);

  const showRatingPopup = async () => {
    try {
      // Check if in-app review is available
      const isAvailable = await StoreReview.isAvailableAsync();
      
      if (isAvailable) {
        // Request the native in-app review
        await StoreReview.requestReview();
      } else {
        // Fallback: Show alert directing to store
        Alert.alert(
          "Rate SOBR",
          "Would you like to rate SOBR in the App Store?",
          [
            { text: "Not Now", style: "cancel" },
            { 
              text: "Rate App", 
              onPress: () => {
                // This would open the App Store for rating
                // The exact URL would need to be configured for your app
                console.log("Opening App Store for rating");
              }
            },
          ]
        );
      }
    } catch (error) {
      console.error("Error requesting review:", error);
    }
  };

  const handleContinue = async () => {
    if (!canContinue) return;
    
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Haptics not available, continue
    }
    
    handleNext();
  };

  const handleNext = () => {
    // Set onboarded to true
    setIsOnboarded(true);
    
    // Complete the progress bar
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: false,
    }).start(() => {
      // Navigate to sign-up after progress bar completes
      setTimeout(() => {
        router.push("/(auth)/sign-up");
      }, 500);
    });
  };

  const handleBack = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Haptics not available, continue
    }
    router.back();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background */}
      <LinearGradient
        colors={['#0B0D24', '#0B0D24']}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.content}>
          {/* Progress Section */}
          <View style={styles.progressSection}>
            <Text style={styles.sectionTitle}>Custom Plan</Text>
            <View style={styles.progressBar}>
              <Animated.View 
                style={[
                  styles.progressFill,
                  {
                    width: progressAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%'],
                    }),
                  }
                ]} 
              />
            </View>
          </View>

          {/* Otto and Speech Bubble Section */}
          <Animated.View
            style={[
              styles.topSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.ottoQuestionContainer}>
              {/* Otto Image */}
              <View style={styles.ottoContainer}>
                <Image
                  source={require('../../assets/images/otto-neutral-box.png')}
                  style={styles.otto}
                  resizeMode="contain"
                />
                <View style={styles.speechTail} />
              </View>

              {/* Question Text */}
              <View style={styles.questionTextContainer}>
                <Animated.View
                  style={[
                    styles.speechBubble,
                    {
                      opacity: bubbleAnim,
                      transform: [
                        {
                          scale: bubbleAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.8, 1],
                          }),
                        },
                      ],
                    },
                  ]}
                >
                  <Text style={styles.speechText}>
                    ForeverSober is dedicated to assisting{'\\n'}individuals just like you.
                  </Text>
                  <Text style={styles.speechSubtext}>
                    Rating us would help us help more{'\\n'}individuals experiencing this problem.
                  </Text>
                </Animated.View>
              </View>
            </View>
          </Animated.View>

          {/* Button Section */}
          <Animated.View
            style={[
              styles.buttonSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <TouchableOpacity
              style={[styles.continueButton, !canContinue && styles.buttonDisabled]}
              onPress={handleContinue}
              activeOpacity={canContinue ? 0.8 : 1}
              disabled={!canContinue}
            >
              <LinearGradient
                colors={canContinue ? ['#0071F7', '#0071F7'] : ['#6B7280', '#4B5563']}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>
                  {canContinue ? 'Continue' : 'Continue'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D24',
  },
  safeArea: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 30,
    left: 16,
    zIndex: 10,
    padding: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 70,
    paddingBottom: height * 0.05,
  },
  progressSection: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#0071F7',
    borderRadius: 2,
  },
  topSection: {
    marginBottom: 60,
  },
  ottoQuestionContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  ottoContainer: {
    marginRight: 16,
    alignItems: 'center',
    position: 'relative',
  },
  otto: {
    width: 80,
    height: 80,
  },
  speechTail: {
    position: 'absolute',
    left: -15,
    top: 20,
    width: 0,
    height: 0,
    borderLeftWidth: 0,
    borderRightWidth: 15,
    borderTopWidth: 10,
    borderBottomWidth: 10,
    borderRightColor: '#0071F7',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  questionTextContainer: {
    flex: 1,
  },
  speechBubble: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#0071F7',
    borderRadius: 16,
    padding: 20,
  },
  speechText: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    lineHeight: 22,
    marginBottom: 12,
  },
  speechSubtext: {
    fontSize: 14,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    lineHeight: 20,
    opacity: 0.8,
  },
  buttonSection: {
    width: '100%',
    alignItems: 'center',
  },
  continueButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#0071F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});