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

const { height } = Dimensions.get('window');

const TEST_USER_EMAIL = 'unreachableslabs.testuser@gmail.com';

export default function FinalScreen() {
  const { setIsOnboarded } = useOnboarding();
  const { showPaywall, isSubscribed, checkSubscription } = useSuperwall();
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  
  const isTestUser = user?.email === TEST_USER_EMAIL;
  const effectiveSubscriptionStatus = isTestUser || isSubscribed;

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
  
  useEffect(() => {
    // Redirect if user is already subscribed
    if (user && effectiveSubscriptionStatus) {
      console.log('User is already subscribed, redirecting to main app');
      console.log('- isTestUser:', isTestUser);
      console.log('- isSubscribed (Superwall):', isSubscribed);
      // Small delay to prevent white screen flash
      setTimeout(() => {
        router.replace('/');
      }, 100);
    }
  }, [user, effectiveSubscriptionStatus, isTestUser, isSubscribed]);

  const handleComplete = async () => {
    if (isLoading) return;
    
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      
      // For test user, bypass paywall flow entirely
      if (isTestUser) {
        setIsLoading(true);
        console.log('Test user detected - redirecting to main app');
        setTimeout(() => {
          router.replace('/');
        }, 100);
        return;
      }
      
      console.log('Showing SOBRD_paywall paywall...');
      const paywallResult = await showPaywall('SOBRD_paywall');
      console.log('Paywall result:', paywallResult);
      
      // If user purchased, wait for Superwall to update and redirect
      if (paywallResult === 'purchased') {
        setIsLoading(true);
        console.log('User purchased subscription - waiting for Superwall update...');
        
        // Give Superwall a moment to update its internal state
        setTimeout(async () => {
          const updatedSubscriptionStatus = await checkSubscription();
          console.log('Updated subscription status:', updatedSubscriptionStatus);
          
          if (updatedSubscriptionStatus) {
            console.log('Subscription confirmed - redirecting to main app');
            router.replace('/');
          } else {
            console.log('Subscription not confirmed - staying on page');
            setIsLoading(false);
          }
        }, 500); // Brief delay to allow Superwall to update
        return;
      }
      
      // If paywall was dismissed
      if (paywallResult === 'dismissed') {
        console.log('User dismissed paywall, staying on final page');
      } else {
        console.log('Unexpected paywall result:', paywallResult);
        Alert.alert(
          'Something went wrong',
          'Please try again.',
          [{ text: 'OK', onPress: () => console.log('User acknowledged unexpected result') }]
        );
      }
    } catch (error) {
      console.error('Error in handleComplete:', error);
      setIsLoading(false);
      
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      Alert.alert(
        'Error',
        'Something went wrong. Please try again.',
        [{ text: 'OK', onPress: () => console.log('User acknowledged error') }]
      );
    }
  };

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
              style={[styles.getStartedButton, isLoading && styles.buttonDisabled]}
              onPress={handleComplete}
              activeOpacity={0.8}
              disabled={isLoading}
            >
              <LinearGradient
                colors={isLoading ? ['#6B7280', '#4B5563'] : ['#0071F7', '#0071F7']}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>
                  {isLoading ? 'Setting up...' : 'Get Started'}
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
});