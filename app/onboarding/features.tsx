import { StyleSheet, View, ScrollView, TouchableOpacity, Animated, Dimensions, Vibration } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import type { MaterialCommunityIcons as IconType } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');
// id: 1,2,3,4,5,6,9,13
const questions = [
  {
    id: 1,
    question: "What's your main motivation for quitting alcohol?",
    emoji: "🎯",
    options: [
      { text: "Better health", icon: "heart-pulse" },
      { text: "Family relationships", icon: "account-group" },
      { text: "Career goals", icon: "briefcase" },
      { text: "Personal growth", icon: "trending-up" },
      { text: "Financial reasons", icon: "currency-usd" }
    ]
  },
  {
    id: 2,
    question: "How long have you been drinking regularly?",
    emoji: "📅",
    options: [
      { text: "Less than 1 year", icon: "calendar" },
      { text: "1-3 years", icon: "calendar-range" },
      { text: "3-5 years", icon: "calendar-clock" },
      { text: "5-10 years", icon: "calendar-multiple" },
      { text: "More than 10 years", icon: "calendar-star" }
    ]
  },
  {
    id: 3,
    question: "How often do you currently drink?",
    emoji: "📊",
    options: [
      { text: "Daily", icon: "chart-line" },
      { text: "Several times a week", icon: "chart-bar" },
      { text: "Weekly", icon: "calendar-week" },
      { text: "Occasionally", icon: "chart-timeline-variant" },
      { text: "Rarely", icon: "chart-donut" }
    ]
  },
  {
    id: 4,
    question: "What triggers your drinking most often?",
    emoji: "⚡",
    options: [
      { text: "Stress", icon: "lightning-bolt" },
      { text: "Social situations", icon: "account-multiple" },
      { text: "Boredom", icon: "clock-outline" },
      { text: "Emotions", icon: "emoticon-sad" },
      { text: "Habit/routine", icon: "repeat" }
    ]
  },
  {
    id: 5,
    question: "Have you tried to quit before?",
    emoji: "🔄",
    options: [
      { text: "This is my first time", icon: "numeric-1-circle" },
      { text: "Once before", icon: "numeric-2-circle" },
      { text: "A few times", icon: "numeric-3-circle" },
      { text: "Many times", icon: "repeat" },
      { text: "I've lost count", icon: "infinity" }
    ]
  },
  {
    id: 6,
    question: "What's your biggest challenge when trying to quit?",
    emoji: "🚧",
    options: [
      { text: "Withdrawal symptoms", icon: "medical-bag" },
      { text: "Social pressure", icon: "account-voice" },
      { text: "Cravings", icon: "brain" },
      { text: "Lack of support", icon: "hand-heart" },
      { text: "Breaking habits", icon: "link-off" }
    ]
  },
  {
    id: 7,
    question: "How would you rate your current support system?",
    emoji: "🤝",
    options: [
      { text: "Very supportive", icon: "heart-multiple" },
      { text: "Somewhat supportive", icon: "heart" },
      { text: "Neutral", icon: "heart-outline" },
      { text: "Not very supportive", icon: "heart-broken" },
      { text: "No support", icon: "heart-off" }
    ]
  },
  {
    id: 8,
    question: "What time of day do you struggle most?",
    emoji: "🕐",
    options: [
      { text: "Morning", icon: "weather-sunny" },
      { text: "Afternoon", icon: "weather-partly-cloudy" },
      { text: "Evening", icon: "weather-sunset" },
      { text: "Night", icon: "weather-night" },
      { text: "It varies", icon: "clock-time-four" }
    ]
  },
  {
    id: 9,
    question: "How do you typically cope with stress?",
    emoji: "😌",
    options: [
      { text: "Exercise", icon: "run" },
      { text: "Meditation", icon: "meditation" },
      { text: "Talking to others", icon: "message" },
      { text: "Drinking (what I want to change)", icon: "glass-cocktail-off" },
      { text: "I don't have healthy coping methods", icon: "help-circle" }
    ]
  },
  {
    id: 10,
    question: "What's your living situation?",
    emoji: "🏠",
    options: [
      { text: "Live alone", icon: "home" },
      { text: "With family", icon: "home-group" },
      { text: "With roommates", icon: "home-account" },
      { text: "With partner", icon: "home-heart" },
      { text: "Other", icon: "home-variant" }
    ]
  },
  {
    id: 11,
    question: "What type of tracking appeals to you most?",
    emoji: "📈",
    options: [
      { text: "Daily check-ins", icon: "calendar-check" },
      { text: "Mood tracking", icon: "emoticon-happy" },
      { text: "Progress milestones", icon: "trophy" },
      { text: "Health improvements", icon: "heart-pulse" },
      { text: "All of the above", icon: "star" }
    ]
  },
  {
    id: 12,
    question: "How do you prefer to learn about recovery?",
    emoji: "📚",
    options: [
      { text: "Reading expert guides & articles", icon: "book-open" },
      { text: "Watching educational videos", icon: "play-circle" },
      { text: "Interactive exercises & tools", icon: "puzzle" },
      { text: "Community discussions & stories", icon: "forum" },
      { text: "All types of content", icon: "library" }
    ]
  },
  {
    id: 13,
    question: "What's your biggest fear about quitting?",
    emoji: "😰",
    options: [
      { text: "Social isolation", icon: "account-remove" },
      { text: "Not being able to cope", icon: "emoticon-cry" },
      { text: "Relapsing", icon: "refresh" },
      { text: "Missing out on fun", icon: "party-popper" },
      { text: "Facing my problems", icon: "mirror" }
    ]
  },
  {
    id: 14,
    question: "How committed are you to this journey?",
    emoji: "💪",
    options: [
      { text: "100% committed", icon: "fire" },
      { text: "Very committed", icon: "thumb-up" },
      { text: "Moderately committed", icon: "hand-okay" },
      { text: "Somewhat committed", icon: "emoticon-neutral" },
      { text: "Just exploring options", icon: "compass" }
    ]
  }
];

// Floating particle component with recovery theme
const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 6000 + Math.random() * 3000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 50,
              duration: 6000 + Math.random() * 3000,
              useNativeDriver: true,
            }),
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
    outputRange: [height + 20, -20],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.6, 0.6, 0],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          transform: [{ translateY }, { translateX }],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <LinearGradient
        colors={['rgba(59, 130, 246, 0.4)', 'rgba(59, 130, 246, 0.1)']}
        style={styles.particleGradient}
      />
    </Animated.View>
  );
};

export default function OnboardingQuestionsScreen() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [showParticles, setShowParticles] = useState(true);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (currentQuestion + 1) / questions.length,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [currentQuestion]);

  const animateTransition = (forward: boolean = true) => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: forward ? -30 : 30,
          duration: 150,
          useNativeDriver: true,
        })
      ]),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        })
      ])
    ]).start();
  };

  const handleBack = () => {
    try {
      Vibration.vibrate(50);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Fallback if haptics fails
    }

    if (currentQuestion > 0) {
      animateTransition(false);
      setTimeout(() => {
        setCurrentQuestion(prev => prev - 1);
      }, 150);
    } else {
      router.back();
    }
  };

  const handleContinue = async () => {
    if (selectedAnswers[currentQuestion] === -1) {
      try {
        Vibration.vibrate([0, 100, 50, 100]);
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      } catch (error) {
        // Fallback if haptics fails
      }
      
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        })
      ]).start();
      return;
    }

    try {
      Vibration.vibrate(75);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (error) {
      // Fallback if haptics fails
    }

    if (currentQuestion < questions.length - 1) {
      animateTransition();
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1);
      }, 150);
    } else {
      // Save onboarding answers when completing the last question
      try {
        const onboardingAnswersData = questions.reduce((acc, question, index) => {
          if (selectedAnswers[index] !== -1) {
            const selectedOption = question.options[selectedAnswers[index]];
            // Map to match interests page question IDs
            const questionMapping: Record<number, string> = {
              1: "motivation",
              2: "drinking_duration", 
              3: "drinking_frequency",
              4: "triggers",
              5: "quit_attempts",
              6: "biggest_challenge",
              7: "support_system",
              8: "difficult_time",
              9: "stress_coping",
              10: "living_situation",
              11: "tracking_preference",
              12: "learning_style", 
              13: "biggest_fear",
              14: "commitment_level"
            };
            
            const questionId = questionMapping[question.id];
            if (questionId) {
              // Create option value mapping based on option text
              let optionValue = "";
              switch(selectedOption.text) {
                case "Better health": optionValue = "health"; break;
                case "Family relationships": optionValue = "family"; break;
                case "Career goals": optionValue = "career"; break;
                case "Personal growth": optionValue = "growth"; break;
                case "Financial reasons": optionValue = "financial"; break;
                case "Less than 1 year": optionValue = "less_1"; break;
                case "1-3 years": optionValue = "1_3"; break;
                case "3-5 years": optionValue = "3_5"; break;
                case "5-10 years": optionValue = "5_10"; break;
                case "More than 10 years": optionValue = "10_plus"; break;
                case "Daily": optionValue = "daily"; break;
                case "Several times a week": optionValue = "several_week"; break;
                case "Weekly": optionValue = "weekly"; break;
                case "Occasionally": optionValue = "occasionally"; break;
                case "Rarely": optionValue = "rarely"; break;
                case "Stress": optionValue = "stress"; break;
                case "Social situations": optionValue = "social"; break;
                case "Boredom": optionValue = "boredom"; break;
                case "Emotions": optionValue = "emotions"; break;
                case "Habit/routine": optionValue = "habit"; break;
                case "This is my first time": optionValue = "first_time"; break;
                case "Once before": optionValue = "once"; break;
                case "A few times": optionValue = "few_times"; break;
                case "Many times": optionValue = "many_times"; break;
                case "I've lost count": optionValue = "lost_count"; break;
                case "Withdrawal symptoms": optionValue = "withdrawal"; break;
                case "Social pressure": optionValue = "social_pressure"; break;
                case "Cravings": optionValue = "cravings"; break;
                case "Lack of support": optionValue = "lack_support"; break;
                case "Breaking habits": optionValue = "breaking_habits"; break;
                case "Very supportive": optionValue = "very_supportive"; break;
                case "Somewhat supportive": optionValue = "somewhat_supportive"; break;
                case "Neutral": optionValue = "neutral"; break;
                case "Not very supportive": optionValue = "not_supportive"; break;
                case "No support": optionValue = "no_support"; break;
                case "Morning": optionValue = "morning"; break;
                case "Afternoon": optionValue = "afternoon"; break;
                case "Evening": optionValue = "evening"; break;
                case "Night": optionValue = "night"; break;
                case "It varies": optionValue = "varies"; break;
                case "Exercise": optionValue = "exercise"; break;
                case "Meditation": optionValue = "meditation"; break;
                case "Talking to others": optionValue = "talking"; break;
                case "Drinking (what I want to change)": optionValue = "drinking"; break;
                case "I don't have healthy coping methods": optionValue = "no_methods"; break;
                case "Live alone": optionValue = "alone"; break;
                case "With family": optionValue = "family"; break;
                case "With roommates": optionValue = "roommates"; break;
                case "With partner": optionValue = "partner"; break;
                case "Other": optionValue = "other"; break;
                case "Daily check-ins": optionValue = "daily_checkins"; break;
                case "Mood tracking": optionValue = "mood_tracking"; break;
                case "Progress milestones": optionValue = "milestones"; break;
                case "Health improvements": optionValue = "health"; break;
                case "All of the above": optionValue = "all"; break;
                case "Reading expert guides & articles": optionValue = "reading_guides"; break;
                case "Watching educational videos": optionValue = "watching_videos"; break;
                case "Interactive exercises & tools": optionValue = "interactive_tools"; break;
                case "Community discussions & stories": optionValue = "community_discussions"; break;
                case "All types of content": optionValue = "all_content"; break;
                case "Social isolation": optionValue = "isolation"; break;
                case "Not being able to cope": optionValue = "not_coping"; break;
                case "Relapsing": optionValue = "relapsing"; break;
                case "Missing out on fun": optionValue = "missing_fun"; break;
                case "Facing my problems": optionValue = "facing_problems"; break;
                case "100% committed": optionValue = "100_committed"; break;
                case "Very committed": optionValue = "very_committed"; break;
                case "Moderately committed": optionValue = "moderately_committed"; break;
                case "Somewhat committed": optionValue = "somewhat_committed"; break;
                case "Just exploring options": optionValue = "exploring"; break;
                default: optionValue = selectedOption.text.toLowerCase().replace(/[^a-z0-9]/g, '_');
              }
              
              acc[questionId] = optionValue;
            }
          }
          return acc;
        }, {} as Record<string, string>);

        await AsyncStorage.setItem(
          "onboardingAnswers",
          JSON.stringify(onboardingAnswersData)
        );
      } catch (error) {
        console.error("Error saving onboarding answers:", error);
      }
      
      router.push('/onboarding/loading');
    }
  };

  const handleOptionSelect = async (optionIndex: number) => {
    try {
      Vibration.vibrate(40);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Fallback if haptics fails
    }

    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const currentQuestionData = questions[currentQuestion];

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Black Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      
      {/* Subtle overlay gradient */}
      <LinearGradient
        colors={['rgba(59, 130, 246, 0.05)', 'transparent', 'rgba(59, 130, 246, 0.02)']}
        style={StyleSheet.absoluteFill}
      />

      {/* Floating particles */}
      {showParticles && (
        <View style={StyleSheet.absoluteFill}>
          {Array.from({ length: 4 }).map((_, index) => (
            <FloatingParticle key={index} delay={index * 2000} />
          ))}
        </View>
      )}

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleBack}
            style={styles.backButton}
          >
            <View style={styles.backButtonContainer}>
              <Ionicons name="arrow-back" size={22} color="#3B82F6" />
            </View>
          </TouchableOpacity>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressBarBackground} />
              <Animated.View 
                style={[
                  styles.progressBarFill,
                  { 
                    width: progressAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%']
                    })
                  }
                ]} 
              />
            </View>
          </View>
        </View>

        <ScrollView 
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View 
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ translateX: slideAnim }]
              }
            ]}
          >
            {/* Question Section */}
            <View style={styles.questionSection}>
              <View style={styles.emojiContainer}>
                <ThemedText style={styles.emoji}>{currentQuestionData.emoji}</ThemedText>
              </View>
              <ThemedText style={styles.question}>
                {currentQuestionData.question}
              </ThemedText>
            </View>

            {/* Options */}
            <View style={styles.optionsContainer}>
              {currentQuestionData.options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleOptionSelect(index)}
                  style={[
                    styles.optionButton,
                    selectedAnswers[currentQuestion] === index && styles.optionButtonSelected
                  ]}
                  activeOpacity={0.8}
                >
                  <View style={styles.optionContent}>
                    <View style={[
                      styles.optionIconContainer,
                      selectedAnswers[currentQuestion] === index && styles.optionIconContainerSelected
                    ]}>
                      <MaterialCommunityIcons 
                        name={option.icon as any} 
                        size={18} 
                        color={selectedAnswers[currentQuestion] === index ? "#FFFFFF" : "#3B82F6"} 
                      />
                    </View>
                    <ThemedText style={[
                      styles.optionText,
                      selectedAnswers[currentQuestion] === index && styles.optionTextSelected
                    ]}>
                      {option.text}
                    </ThemedText>
                    {selectedAnswers[currentQuestion] === index && (
                      <View style={styles.checkmark}>
                        <MaterialCommunityIcons name="check" size={14} color="#FFFFFF" />
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        </ScrollView>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <Animated.View style={[styles.ctaContainer, { transform: [{ scale: scaleAnim }] }]}>
            <TouchableOpacity
              onPress={handleContinue}
              style={[
                styles.button,
                selectedAnswers[currentQuestion] === -1 && styles.buttonDisabled
              ]}
              activeOpacity={0.8}
            >
              <View style={[
                styles.buttonContent,
                { backgroundColor: selectedAnswers[currentQuestion] === -1 ? 'rgba(59, 130, 246, 0.5)' : '#3B82F6' }
              ]}>
                <ThemedText style={[
                  styles.buttonText,
                  selectedAnswers[currentQuestion] === -1 && styles.buttonTextDisabled
                ]}>
                  {currentQuestion === questions.length - 1 ? 'Complete Setup' : 'Continue'}
                </ThemedText>
                <MaterialCommunityIcons 
                  name="arrow-right" 
                  size={18} 
                  color={selectedAnswers[currentQuestion] === -1 ? "rgba(255, 255, 255, 0.7)" : "#FFFFFF"} 
                  style={styles.buttonIcon}
                />
              </View>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 16,
  },
  backButton: {
    padding: 4,
  },
  backButtonContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  progressContainer: {
    flex: 1,
    gap: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'transparent',
    borderRadius: 3,
    overflow: 'hidden',
    position: 'relative',
  },
  progressBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderRadius: 3,
  },
  progressBarFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    backgroundColor: '#3B82F6',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 13,
    color: '#9CA3AF',
    fontFamily: 'RethinkSans',
    fontWeight: '600',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    minHeight: height * 0.7,
  },
  questionSection: {
    alignItems: 'center',
    gap: 24,
    paddingBottom: 20,
    paddingTop: 0,
  },
  emojiContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  emoji: {
    fontSize: 36,
    lineHeight: 40,
  },
  question: {
    fontSize: 22,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  optionsContainer: {
    gap: 12,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  optionButton: {
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1.5,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    overflow: 'hidden',
    minHeight: 60,
    shadowColor: 'rgba(59, 130, 246, 0.3)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  optionButtonSelected: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderColor: '#3B82F6',
    transform: [{ scale: 1.02 }],
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.8,
    shadowRadius: 16,
    elevation: 12,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 14,
    minHeight: 56,
  },
  optionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIconContainerSelected: {
    backgroundColor: '#3B82F6',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: '#E5E7EB',
    fontFamily: 'RethinkSans',
    fontWeight: '500',
    lineHeight: 22,
  },
  optionTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 24,
    paddingBottom: height * 0.02,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(59, 130, 246, 0.2)',
  },
  ctaContainer: {
    width: '100%',
  },
  button: {
    height: 54,
    borderRadius: 27,
    overflow: 'hidden',
    shadowColor: 'rgba(59, 130, 246, 0.5)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
    shadowOpacity: 0.2,
  },
  buttonContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    borderRadius: 27,
    backgroundColor: '#3B82F6',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontFamily: 'RethinkSans',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  buttonTextDisabled: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  buttonIcon: {
    marginLeft: 4,
  },
  particle: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 1.5,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 1.5,
  },
}); 