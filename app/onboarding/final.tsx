import { StyleSheet, View, Dimensions, Animated, Alert, Text, TouchableOpacity } from 'react-native';
import { useOnboarding } from '@/contexts/OnboardingContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useState, useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useSuperwall } from '@/hooks/useSuperwall';
import { useAuth } from '@/contexts/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WelcomeScreen from '@/components/WelcomeScreen';

const { height } = Dimensions.get('window');

const TEST_USER_EMAIL = 'unreachableslabs.testuser@gmail.com';
const WELCOME_SCREEN_SHOWN_KEY = 'welcomeScreenShown';

export default function FinalScreen() {
  const { checkSubscriptionStatus, setHasActiveSubscriptionDirectly } = useOnboarding();
  const { showPaywall } = useSuperwall();
  const { user } = useAuth();
  const router = useRouter();
  const [checkingSubscription, setCheckingSubscription] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  
  const isTestUser = user?.email === TEST_USER_EMAIL;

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
    ]).start();
  }, []);

  // Check if user already has an active subscription when component mounts
  useEffect(() => {
    const checkExistingSubscription = async () => {
      if (__DEV__) {
        console.log('🔍 [Final] Checking if user already has subscription...');
      }
      
      setCheckingSubscription(true);
      
      try {
        // Check current subscription status
        const hasSubscription = await checkSubscriptionStatus();
        
        if (hasSubscription) {
          if (__DEV__) {
            console.log('✅ [Final] User already has active subscription, proceeding to main app');
          }
          
          // User already has subscription, navigate to main app
          setTimeout(() => {
            router.replace('/(tabs)');
          }, 1000);
        }
      } catch (error) {
        console.error('Error checking subscription status:', error);
      } finally {
        setCheckingSubscription(false);
      }
    };
    
    // Only check if user is logged in
    if (user) {
      checkExistingSubscription();
    } else {
      setCheckingSubscription(false);
    }
  }, [user]);

  const handleGetStarted = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      
      // For test user, bypass paywall flow entirely
      if (isTestUser) {
        console.log('Test user detected - redirecting to main app');
        setTimeout(() => {
          router.replace('/(tabs)');
        }, 100);
        return;
      }
      
      if (__DEV__) {
        console.log('🎯 [Final] Get Started pressed, presenting paywall...');
      }

      // Show loading state while waiting for paywall result
      setProcessingPayment(true);

      // Present the paywall
      const result = await showPaywall('SOBRD_paywall');
      
      // Hide loading state
      setProcessingPayment(false);
      
      if (result === 'purchased') {
        if (__DEV__) {
          console.log('✅ [Final] Purchase successful, checking if first time...');
        }
        
        // Check if this is the user's first subscription
        const hasShownWelcome = await AsyncStorage.getItem(`${WELCOME_SCREEN_SHOWN_KEY}_${user?.id}`);
        
        if (!hasShownWelcome) {
          // First time subscriber - show welcome screen
          await AsyncStorage.setItem(`${WELCOME_SCREEN_SHOWN_KEY}_${user?.id}`, 'true');
          setShowWelcome(true);
        } else {
          // Returning subscriber - go directly to main app
          router.replace('/(tabs)');
        }
      } else if (result === 'restored') {
        if (__DEV__) {
          console.log('✅ [Final] Purchases restored, navigating immediately...');
        }
        
        // For restored purchases, always go directly to main app
        router.replace('/(tabs)');
      } else {
        if (__DEV__) {
          console.log('❌ [Final] Purchase cancelled or failed');
        }
      }
    } catch (error) {
      console.error('Error presenting paywall:', error);
      setProcessingPayment(false);
      // On error, keep them on this screen
    }
  };

  const handleWelcomeContinue = () => {
    setShowWelcome(false);
    router.replace('/(tabs)');
  };

  // Show welcome screen if user just made their first purchase
  if (showWelcome) {
    const userName = user?.email?.split('@')[0] || user?.user_metadata?.name || 'Champion';
    return (
      <WelcomeScreen 
        userName={userName}
        onContinue={handleWelcomeContinue}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Clean solid background matching other onboarding pages */}
      <LinearGradient
        colors={['#0B0D24', '#0B0D24']}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Header Section */}
          <Animated.View
            style={[
              styles.header,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.logoContainer}>
              <Ionicons name="checkmark-circle" size={80} color="#0071F7" />
            </View>
            
            <Text style={styles.title}>
              You're All Set!
            </Text>
            
            <Text style={styles.subtitle}>
              Your personalized recovery plan is ready.{'\n'}Let's start your journey to freedom.
            </Text>
          </Animated.View>

          {/* Features List */}
          <Animated.View
            style={[
              styles.featuresContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.featuresTitle}>What's included:</Text>
            
            <View style={styles.featuresList}>
              {[
                'AI-powered daily tasks',
                'Progress tracking & insights', 
                'Craving support tools',
                'Personalized recovery plan'
              ].map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <View style={styles.bulletPoint} />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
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
              style={[styles.getStartedButton, (processingPayment || checkingSubscription) && styles.buttonDisabled]}
              onPress={handleGetStarted}
              activeOpacity={0.8}
              disabled={processingPayment || checkingSubscription}
            >
              <LinearGradient
                colors={(processingPayment || checkingSubscription) ? ['#6B7280', '#4B5563'] : ['#0071F7', '#0071F7']}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>
                  {checkingSubscription ? 'Checking...' : processingPayment ? 'Processing...' : 'Get Started'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            
            <Text style={styles.disclaimer}>
              Start your recovery journey with ForeverSober
            </Text>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 200, // Make space for the absolute header
    paddingBottom: 120, // Make space for the absolute button
  },
  header: {
    alignItems: 'center',
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
  },
  logoContainer: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  featuresContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuresTitle: {
    fontSize: 18,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 24,
    textAlign: 'center',
  },
  featuresList: {
    gap: 16,
    width: '100%',
    alignItems: 'center',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    marginRight: 16,
  },
  featureText: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  buttonSection: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
    position: 'absolute',
    bottom: height * 0.05,
    left: 20,
    right: 20,
  },
  getStartedButton: {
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
    opacity: 0.7,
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
  disclaimer: {
    fontSize: 14,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#64748B',
    textAlign: 'center',
  },
  testButton: {
    width: '100%',
    height: 44,
    borderRadius: 22,
    backgroundColor: '#374151',
    borderWidth: 1,
    borderColor: '#6B7280',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  testButtonText: {
    fontSize: 14,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#D1D5DB',
    letterSpacing: 0.5,
  },
});