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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveOnboardingData } from "@/lib/asyncStorageHelpers";

const { height } = Dimensions.get("window");

export default function PersonalizationInputScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [selectedDrinksPerWeek, setSelectedDrinksPerWeek] = useState<number>(7); // Default to 7
  const [selectedCostPerDrink, setSelectedCostPerDrink] = useState<number>(10); // Default to $10
  const drinksScrollViewRef = useRef<ScrollView>(null);
  const costScrollViewRef = useRef<ScrollView>(null);
  
  // Generate options for drinks per week (0-100)
  const drinksOptions = Array.from({ length: 101 }, (_, i) => i);
  // Generate options for cost per drink ($1-$50)
  const costOptions = Array.from({ length: 50 }, (_, i) => i + 1);
  const ITEM_HEIGHT = 40;

  useEffect(() => {
    // Entrance animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Initial scroll to center the default values
    setTimeout(() => {
      const drinksIndex = drinksOptions.indexOf(selectedDrinksPerWeek);
      const costIndex = costOptions.indexOf(selectedCostPerDrink);
      
      if (drinksIndex !== -1 && drinksScrollViewRef.current) {
        drinksScrollViewRef.current.scrollTo({
          y: drinksIndex * ITEM_HEIGHT,
          animated: false,
        });
      }
      
      if (costIndex !== -1 && costScrollViewRef.current) {
        costScrollViewRef.current.scrollTo({
          y: costIndex * ITEM_HEIGHT,
          animated: false,
        });
      }
    }, 100);
  }, []);

  const handleDrinksScroll = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const index = Math.round(scrollY / ITEM_HEIGHT);
    const clampedIndex = Math.max(0, Math.min(index, drinksOptions.length - 1));
    setSelectedDrinksPerWeek(drinksOptions[clampedIndex]);
  };

  const handleDrinksScrollEnd = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const index = Math.round(scrollY / ITEM_HEIGHT);
    const clampedIndex = Math.max(0, Math.min(index, drinksOptions.length - 1));
    
    if (drinksScrollViewRef.current) {
      drinksScrollViewRef.current.scrollTo({
        y: clampedIndex * ITEM_HEIGHT,
        animated: true,
      });
    }
    setSelectedDrinksPerWeek(drinksOptions[clampedIndex]);
  };

  const handleCostScroll = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const index = Math.round(scrollY / ITEM_HEIGHT);
    const clampedIndex = Math.max(0, Math.min(index, costOptions.length - 1));
    setSelectedCostPerDrink(costOptions[clampedIndex]);
  };

  const handleCostScrollEnd = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const index = Math.round(scrollY / ITEM_HEIGHT);
    const clampedIndex = Math.max(0, Math.min(index, costOptions.length - 1));
    
    if (costScrollViewRef.current) {
      costScrollViewRef.current.scrollTo({
        y: clampedIndex * ITEM_HEIGHT,
        animated: true,
      });
    }
    setSelectedCostPerDrink(costOptions[clampedIndex]);
  };

  const handleNext = async () => {
    if (!selectedDrinksPerWeek || !selectedCostPerDrink) return;
    
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Haptics not available, continue
    }
    
    // Save drinks data to storage for later use in savings calculation
    try {
      await AsyncStorage.setItem('drinksPerWeek', selectedDrinksPerWeek.toString());
      await AsyncStorage.setItem('costPerDrink', selectedCostPerDrink.toString());
    } catch (error) {
      console.error('Error saving user inputs:', error);
    }
    
    // Save drinks data to onboarding storage
    await saveOnboardingData({
      drinksPerWeek: selectedDrinksPerWeek.toString(),
      costPerDrink: selectedCostPerDrink.toString()
    });
    
    router.push("/onboarding/question12");
  };

  const handleBack = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Haptics not available, continue
    }
    router.back();
  };

  const isValidInput = selectedDrinksPerWeek >= 0 && selectedCostPerDrink > 0;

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
                    Jot down two numbers: drinks per week and cost per drink.{'\n\n'}I'll crunch your savings soon!
                  </Text>
                </View>
              </View>
            </View>

            {/* Picker Fields - Horizontal layout */}
            <View style={styles.pickersContainer}>
              {/* Drinks per week picker */}
              <View style={styles.pickerSection}>
                <Text style={styles.pickerLabel}>Drinks/week: {selectedDrinksPerWeek}</Text>
                <View style={styles.wheelContainer}>
                  <ScrollView
                    ref={drinksScrollViewRef}
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    onScroll={handleDrinksScroll}
                    onMomentumScrollEnd={handleDrinksScrollEnd}
                    scrollEventThrottle={16}
                    snapToInterval={ITEM_HEIGHT}
                    decelerationRate="fast"
                  >
                    {drinksOptions.map((drinks) => (
                      <View
                        key={drinks}
                        style={[
                          styles.option,
                          selectedDrinksPerWeek === drinks && styles.optionSelected,
                        ]}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            selectedDrinksPerWeek === drinks && styles.optionTextSelected,
                          ]}
                        >
                          {drinks}
                        </Text>
                      </View>
                    ))}
                  </ScrollView>
                  <View style={styles.centerIndicator} />
                </View>
              </View>

              {/* Cost per drink picker */}
              <View style={styles.pickerSection}>
                <Text style={styles.pickerLabel}>${selectedCostPerDrink}/drink</Text>
                <View style={styles.wheelContainer}>
                  <ScrollView
                    ref={costScrollViewRef}
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    onScroll={handleCostScroll}
                    onMomentumScrollEnd={handleCostScrollEnd}
                    scrollEventThrottle={16}
                    snapToInterval={ITEM_HEIGHT}
                    decelerationRate="fast"
                  >
                    {costOptions.map((cost) => (
                      <View
                        key={cost}
                        style={[
                          styles.option,
                          selectedCostPerDrink === cost && styles.optionSelected,
                        ]}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            selectedCostPerDrink === cost && styles.optionTextSelected,
                          ]}
                        >
                          ${cost}
                        </Text>
                      </View>
                    ))}
                  </ScrollView>
                  <View style={styles.centerIndicator} />
                </View>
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
                isValidInput ? styles.nextButtonActive : styles.nextButtonInactive,
              ]}
              onPress={handleNext}
              activeOpacity={0.8}
              disabled={!isValidInput}
            >
              <LinearGradient
                colors={isValidInput ? ['#0071F7', '#0071F7'] : ['#4A5568', '#4A5568']}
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
    justifyContent: 'flex-start',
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
  pickersContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 30,
    marginBottom: 20,
  },
  pickerSection: {
    flex: 1,
  },
  pickerLabel: {
    fontSize: 14,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#0071F7',
    marginBottom: 12,
    textAlign: 'center',
  },
  wheelContainer: {
    position: 'relative',
    height: 160,
    borderWidth: 2,
    borderColor: '#0071F7',
    borderRadius: 16,
    backgroundColor: 'rgba(0, 113, 247, 0.05)',
    overflow: 'hidden',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 60, // Center the items
  },
  option: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  optionSelected: {
    backgroundColor: 'transparent',
  },
  optionText: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    opacity: 0.3,
  },
  optionTextSelected: {
    fontSize: 18,
    opacity: 1,
    color: '#0071F7',
  },
  centerIndicator: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 40,
    marginTop: -20,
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