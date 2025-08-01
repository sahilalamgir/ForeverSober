import { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { saveOnboardingField } from "@/lib/asyncStorageHelpers";

const { height } = Dimensions.get("window");

export default function Question2Screen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [selectedAge, setSelectedAge] = useState<number>(25); // Default to 25
  const scrollViewRef = useRef<ScrollView>(null);
  
  const ages = Array.from({ length: 133 }, (_, i) => i + 18); // Ages 18-150
  const ITEM_HEIGHT = 50;

  useEffect(() => {
    // Entrance animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Initial scroll to center the default age
    setTimeout(() => {
      const initialIndex = ages.indexOf(selectedAge);
      if (initialIndex !== -1 && scrollViewRef.current) {
        scrollViewRef.current.scrollTo({
          y: initialIndex * ITEM_HEIGHT,
          animated: false,
        });
      }
    }, 100);
  }, []);

  const handleScroll = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const index = Math.round(scrollY / ITEM_HEIGHT);
    const clampedIndex = Math.max(0, Math.min(index, ages.length - 1));
    setSelectedAge(ages[clampedIndex]);
  };

  const handleScrollEnd = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const index = Math.round(scrollY / ITEM_HEIGHT);
    const clampedIndex = Math.max(0, Math.min(index, ages.length - 1));
    
    // Snap to the nearest item
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: clampedIndex * ITEM_HEIGHT,
        animated: true,
      });
    }
    setSelectedAge(ages[clampedIndex]);
  };

  const handleNext = async () => {
    if (!selectedAge) return;
    
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Haptics not available, continue
    }
    
    // Save age to storage
    await saveOnboardingField('age', selectedAge.toString());
    router.push("/onboarding/question3");
  };

  const handleBack = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Haptics not available, continue
    }
    router.back();
  };

  const isValidAge = selectedAge !== null;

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
            <Text style={styles.sectionTitle}>Profile</Text>
            <View style={styles.progressBar}>
              <View style={styles.progressSegment} />
              <View style={styles.progressDivider} />
              <View style={styles.progressSegment} />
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
                    Age affects recovery speed and recommended strategies.{'\n\n'}What's your age?
                  </Text>
                </View>
              </View>
            </View>

            {/* Age Picker */}
            <View style={styles.pickerContainer}>
              <Text style={styles.pickerLabel}>Your age: {selectedAge}</Text>
              <View style={styles.wheelContainer}>
                <ScrollView
                  ref={scrollViewRef}
                  style={styles.ageScrollView}
                  contentContainerStyle={styles.ageScrollContent}
                  showsVerticalScrollIndicator={false}
                  onScroll={handleScroll}
                  onMomentumScrollEnd={handleScrollEnd}
                  scrollEventThrottle={16}
                  snapToInterval={ITEM_HEIGHT}
                  decelerationRate="fast"
                >
                  {ages.map((age, index) => (
                    <View
                      key={age}
                      style={[
                        styles.ageOption,
                        selectedAge === age && styles.ageOptionSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.ageOptionText,
                          selectedAge === age && styles.ageOptionTextSelected,
                        ]}
                      >
                        {age}
                      </Text>
                    </View>
                  ))}
                </ScrollView>
                <View style={styles.centerIndicator} />
              </View>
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
                isValidAge ? styles.nextButtonActive : styles.nextButtonInactive,
              ]}
              onPress={handleNext}
              activeOpacity={0.8}
              disabled={!isValidAge}
            >
              <LinearGradient
                colors={isValidAge ? ['#0071F7', '#0071F7'] : ['#4A5568', '#4A5568']}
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
  progressDivider: {
    width: 8,
    height: 4,
    backgroundColor: 'transparent',
  },
  questionSection: {
    flex: 1,
  },
  ottoQuestionContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 40,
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
    alignItems: 'flex-start',
  },
  speechBubble: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#0071F7',
    borderRadius: 16,
    padding: 20,
    marginBottom: 4,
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
  pickerContainer: {
    marginTop: 20,
  },
  pickerLabel: {
    fontSize: 18,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#0071F7',
    marginBottom: 16,
    textAlign: 'center',
  },
  wheelContainer: {
    position: 'relative',
    height: 200,
    borderWidth: 2,
    borderColor: '#0071F7',
    borderRadius: 16,
    backgroundColor: 'rgba(0, 113, 247, 0.05)',
    overflow: 'hidden',
  },
  ageScrollView: {
    flex: 1,
  },
  ageScrollContent: {
    paddingVertical: 75, // Center the items
  },
  ageOption: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  ageOptionSelected: {
    backgroundColor: 'transparent',
  },
  ageOptionText: {
    fontSize: 20,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    opacity: 0.3,
  },
  ageOptionTextSelected: {
    fontSize: 24,
    opacity: 1,
    color: '#0071F7',
  },
  centerIndicator: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 50,
    marginTop: -25,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#0071F7',
    backgroundColor: 'rgba(0, 113, 247, 0.1)',
    pointerEvents: 'none',
  },
  buttonSection: {
    paddingTop: 20,
  },
  nextButton: {
    height: 56,
    borderRadius: 28,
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