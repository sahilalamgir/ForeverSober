import { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { useOnboarding } from "@/contexts/OnboardingContext";

const { height } = Dimensions.get("window");

export default function AppFeaturesScreen() {
  const router = useRouter();
  const { setIsOnboarded } = useOnboarding();
  const [canContinue, setCanContinue] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const bubbleAnim = useRef(new Animated.Value(0)).current;
  const featuresAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current; // Start at 0 for animation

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
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    // Animate features list after entrance
    setTimeout(() => {
      Animated.timing(featuresAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }, 500);
    
    // Enable continue button after 1 second
    const enableContinueTimer = setTimeout(() => {
      setCanContinue(true);
    }, 1000);

    return () => clearTimeout(enableContinueTimer);
  }, [bubbleAnim, fadeAnim, slideAnim, featuresAnim]);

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
              <View style={[styles.progressSegment, styles.filledSegment]} />
              <View style={styles.progressDivider} />
              <View style={[styles.progressSegment, styles.filledSegment]} />
              <View style={styles.progressDivider} />
              <View style={[styles.progressSegment, styles.filledSegment]} />
              <View style={styles.progressDivider} />
              <Animated.View 
                style={[
                  styles.progressSegment,
                  {
                    backgroundColor: progressAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['rgba(255, 255, 255, 0.2)', '#0071F7'],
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
                    Here's how we will help you quit drinking.
                  </Text>
                </Animated.View>
              </View>
            </View>
          </Animated.View>

          {/* Features List Section */}
          <Animated.View
            style={[
              styles.featuresSection,
              {
                opacity: featuresAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.feature}>
              <Ionicons name="timer-outline" size={20} color="#0071F7" />
              <Text style={styles.featureText}>Sobriety Timer - Track your progress</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="cash-outline" size={20} color="#0071F7" />
              <Text style={styles.featureText}>Money Saved Calculator - See your savings</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#0071F7" />
              <Text style={styles.featureText}>Daily Tasks - Personalized activities</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="book-outline" size={20} color="#0071F7" />
              <Text style={styles.featureText}>Daily Journal - Track mood & cravings</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="school-outline" size={20} color="#0071F7" />
              <Text style={styles.featureText}>Learning Modules - Recovery education</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="heart-outline" size={20} color="#0071F7" />
              <Text style={styles.featureText}>Motivation Hub - Inspiring content</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="alert-circle-outline" size={20} color="#0071F7" />
              <Text style={styles.featureText}>Panic Button - Emergency support</Text>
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
    top: 50,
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
    flexDirection: 'row',
    alignItems: 'center',
    height: 4,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
  },
  filledSegment: {
    backgroundColor: '#0071F7',
  },
  progressDivider: {
    width: 8,
    height: 4,
    backgroundColor: 'transparent',
  },
  topSection: {
    marginBottom: 30,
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
    right: -15,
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
  },
  speechSubtext: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    lineHeight: 20,
    opacity: 0.8,
  },
  featuresSection: {
    marginBottom: 40,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingLeft: 20,
    paddingRight: 20,
  },
  featureText: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 12,
    flexWrap: 'wrap',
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