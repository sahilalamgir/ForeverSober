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
import { OnboardingStorage } from "@/lib/onboardingStorage";

const { height } = Dimensions.get("window");

const quitAttemptOptions = [
  "Never tried to quit",
  "Tried once, didn't work", 
  "Tried a few times",
  "Many attempts",
  "Successfully quit for a while"
];

export default function Question12Screen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [selectedAttempt, setSelectedAttempt] = useState<string | null>(null);

  useEffect(() => {
    // Entrance animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleNext = async () => {
    if (!selectedAttempt) return;
    
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Haptics not available, continue
    }
    // Save quit attempt info to storage
    await OnboardingStorage.saveOnboardingField('previousAttempts', selectedAttempt);
    router.push("/onboarding/custom-plan-loading");
  };

  const handleBack = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Haptics not available, continue
    }
    router.back();
  };

  const handleOptionSelect = (option: string) => {
    setSelectedAttempt(option);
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
            <Text style={styles.sectionTitle}>Personalization</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressSegment, styles.filledSegment]} />
              <View style={styles.progressDivider} />
              <View style={[styles.progressSegment, styles.filledSegment]} />
              <View style={styles.progressDivider} />
              <View style={styles.progressSegment} />
              <View style={styles.progressDivider} />
              <View style={styles.progressSegment} />
            </View>
          </View>

          {/* Otto and Question Section */}
          <Animated.View
            style={[
              styles.questionSection,
              { opacity: fadeAnim },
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
                <View style={styles.speechBubble}>
                  <Text style={styles.questionText}>
                    Have you tried to quit drinking before?
                  </Text>
                </View>
              </View>
            </View>

            {/* Options */}
            <View style={styles.optionsContainer}>
              {quitAttemptOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.optionButton,
                    selectedAttempt === option && styles.selectedOption,
                  ]}
                  onPress={() => handleOptionSelect(option)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedAttempt === option && styles.selectedOptionText,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          {/* Next Button */}
          <Animated.View
            style={[
              styles.buttonSection,
              { opacity: fadeAnim },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.nextButton,
                selectedAttempt ? styles.nextButtonActive : styles.nextButtonInactive,
              ]}
              onPress={handleNext}
              activeOpacity={0.8}
              disabled={!selectedAttempt}
            >
              <LinearGradient
                colors={selectedAttempt ? ['#0071F7', '#0071F7'] : ['#4A5568', '#4A5568']}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Next</Text>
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
    paddingBottom: height * 0.03,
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
  questionSection: {
    flex: 1,
    justifyContent: 'space-between',
  },
  ottoQuestionContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 30,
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
  questionText: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    lineHeight: 22,
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  optionButton: {
    borderWidth: 2,
    borderColor: '#0071F7',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: 'transparent',
  },
  selectedOption: {
    backgroundColor: 'rgba(0, 113, 247, 0.2)',
  },
  optionText: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  selectedOptionText: {
    color: '#0071F7',
  },
  buttonSection: {
    paddingTop: 20,
  },
  nextButton: {
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
  },
  nextButtonActive: {
    shadowColor: '#0071F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  nextButtonInactive: {
    opacity: 0.6,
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