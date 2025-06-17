import { StyleSheet, View, Dimensions, Vibration, Animated as RNAnimated, Alert } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useOnboarding } from '@/contexts/OnboardingContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { MaterialCommunityIcons as IconType } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { TouchableOpacity } from 'react-native';
import { useState, useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useSuperwall } from '@/hooks/useSuperwall';
import { useAuth } from '@/contexts/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { height, width } = Dimensions.get('window');

// Testing configuration
const TEST_USER_EMAIL = 'unreachableslabs.testuser@gmail.com';

// Enhanced floating particle component for recovery theme
const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new RNAnimated.Value(0)).current;
  const translateX = useRef(new RNAnimated.Value(0)).current;
  const scale = useRef(new RNAnimated.Value(0)).current;
  const rotation = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.parallel([
            RNAnimated.timing(animValue, {
              toValue: 1,
              duration: 12000 + Math.random() * 6000,
              useNativeDriver: true,
            }),
            RNAnimated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 100,
              duration: 12000 + Math.random() * 6000,
              useNativeDriver: true,
            }),
            RNAnimated.timing(rotation, {
              toValue: 360,
              duration: 8000 + Math.random() * 4000,
              useNativeDriver: true,
            }),
            RNAnimated.sequence([
              RNAnimated.timing(scale, {
                toValue: 1,
                duration: 3000,
                useNativeDriver: true,
              }),
              RNAnimated.timing(scale, {
                toValue: 0.3,
                duration: 3000,
                useNativeDriver: true,
              }),
            ]),
          ]),
          RNAnimated.timing(animValue, {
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
    outputRange: [height + 50, -50],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.9, 0.9, 0],
  });

  return (
    <RNAnimated.View
      style={[
        styles.particle,
        {
          transform: [
            { translateY }, 
            { translateX }, 
            { scale },
            { rotate: rotation.interpolate({
              inputRange: [0, 360],
              outputRange: ['0deg', '360deg']
            })}
          ],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <LinearGradient
        colors={['rgba(59, 130, 246, 0.7)', 'rgba(59, 130, 246, 0.4)', 'rgba(59, 130, 246, 0.2)']}
        style={styles.particleGradient}
      />
    </RNAnimated.View>
  );
};

export default function FinalScreen() {
  const { setIsOnboarded } = useOnboarding();
  const { showPaywall, isSubscribed, checkSubscription } = useSuperwall();
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  // Check if current user is the test user
  const isTestUser = user?.email === TEST_USER_EMAIL;
  
  // Animated values for the main icon
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const glowIntensity = useSharedValue(0.5);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    // Enhanced breathing animation
    scale.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 3000 }),
        withTiming(1, { duration: 3000 })
      ),
      -1,
      true
    );

    // Slow rotation
    rotation.value = withRepeat(
      withTiming(360, { duration: 30000 }),
      -1,
      false
    );

    // Enhanced glow pulsing
    glowIntensity.value = withRepeat(
      withSequence(
        withTiming(0.9, { duration: 2500 }),
        withTiming(0.5, { duration: 2500 })
      ),
      -1,
      true
    );

    // Pulse animation
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1500 }),
        withTiming(1, { duration: 1500 })
      ),
      -1,
      true
    );
  }, []);

  const animatedIconStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}deg` }
      ],
    };
  });

  const glowStyle = useAnimatedStyle(() => {
    return {
      opacity: glowIntensity.value,
      transform: [{ scale: pulseScale.value * (1 + glowIntensity.value * 0.4) }],
    };
  });

  const handleComplete = async () => {
    if (isLoading) return;
    
    try {
      // Add vibration feedback
      Vibration.vibrate(100);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Show the paywall with the specified ID (don't show loading yet)
      console.log('Showing SOBRD_paywall paywall...');
      const paywallResult = await showPaywall('SOBRD_paywall');
      console.log('Paywall result:', paywallResult);
      
      if (paywallResult === 'purchased') {
        // User purchased subscription, show loading while redirecting
        setIsLoading(true);
        console.log('User purchased subscription, redirecting to main app');
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/');
        // Don't reset loading here since we're navigating away
      } else if (paywallResult === 'dismissed') {
        // Check if this is the test user
        if (isTestUser) {
          // Test user can proceed even after dismissing paywall
          setIsLoading(true);
          console.log('Test user dismissed paywall, allowing access to main app');
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          router.replace('/');
        } else {
          // Regular user dismissed paywall, show subscription required message
          console.log('User dismissed paywall, staying on final page');
          
          Alert.alert(
            'Subscription Required',
            'A subscription is required to access SOBR. Please subscribe to continue your recovery journey.',
            [
              {
                text: 'Try Again',
                onPress: () => console.log('User will try paywall again'),
              }
            ]
          );
        }
      } else {
        // Handle any other unexpected result
        console.log('Unexpected paywall result:', paywallResult);
        
        Alert.alert(
          'Something went wrong',
          'Please try again.',
          [
            {
              text: 'OK',
              onPress: () => console.log('User acknowledged unexpected result'),
            }
          ]
        );
      }
    } catch (error) {
      console.error('Error in handleComplete:', error);
      setIsLoading(false); // Reset loading state on error
      
      Vibration.vibrate([0, 100, 50, 100]);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      
      Alert.alert(
        'Error',
        'Something went wrong. Please try again.',
        [
          {
            text: 'OK',
            onPress: () => console.log('User acknowledged error'),
          }
        ]
      );
    }
  };

  const handleDevReset = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      Alert.alert(
        'Dev Reset',
        'This will reset your onboarding status and restart the onboarding flow. Are you sure?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Reset',
            style: 'destructive',
            onPress: async () => {
              try {
                // Clear onboarding status
                await AsyncStorage.removeItem('hasCompletedOnboarding');
                console.log('[DEV] Onboarding status cleared');
                
                // Redirect to onboarding start
                router.replace('/onboarding');
                
                await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              } catch (error) {
                console.error('[DEV] Error resetting onboarding:', error);
                Alert.alert('Error', 'Failed to reset onboarding status');
              }
            },
          },
        ]
      );
    } catch (error) {
      console.error('[DEV] Error in dev reset:', error);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Enhanced Background with cleaner blue gradients */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      <LinearGradient
        colors={[
          'rgba(59, 130, 246, 0.18)',
          'rgba(0, 0, 0, 0.88)',
          'rgba(59, 130, 246, 0.12)',
          'rgba(0, 0, 0, 0.92)',
          'rgba(59, 130, 246, 0.08)',
          'rgba(0, 0, 0, 0.96)',
          'rgba(59, 130, 246, 0.04)',
          'rgba(0, 0, 0, 1)'
        ]}
        locations={[0, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Subtle radial gradient overlay */}
      <LinearGradient
        colors={[
          'rgba(59, 130, 246, 0.12)',
          'transparent',
          'rgba(59, 130, 246, 0.06)',
          'transparent'
        ]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Enhanced floating particles */}
      <View style={StyleSheet.absoluteFill}>
        {Array.from({ length: 12 }).map((_, index) => (
          <FloatingParticle key={index} delay={index * 700} />
        ))}
      </View>

      <SafeAreaView style={styles.safeArea}>
        {/* Dev Reset Button - Always visible */}
        <Animated.View 
          entering={FadeInUp.delay(100).springify()}
          style={styles.devButtonContainer}
        >
          <TouchableOpacity
            style={styles.devButton}
            onPress={handleDevReset}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="refresh" size={16} color="#EF4444" />
            <ThemedText style={styles.devButtonText}>DEV RESET</ThemedText>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.content}>
          {/* Enhanced Header Section - Moved Higher */}
          <Animated.View 
            style={styles.header}
            entering={FadeInUp.delay(200).springify().damping(15)}
          >
            <ThemedText style={styles.title}>
              🎉 Welcome to SOBR!
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Your journey to freedom starts now.{'\n'}Every step forward is a victory worth celebrating.
            </ThemedText>
          </Animated.View>

          {/* Enhanced Feature Cards Section */}
          <View style={styles.featuresSection}>
            <Animated.View 
              entering={FadeInUp.delay(300).springify()}
              style={styles.sectionHeader}
            >
              <ThemedText style={styles.sectionTitle}>What awaits you</ThemedText>
            </Animated.View>
            
            <View style={styles.features}>
              <FeatureCard
                icon="chart-timeline-variant"
                title="Savings Tracker"
                description="See how much money you're saving by staying sober"
                delay={400}
              />
              <FeatureCard
                icon="hand-heart"
                title="Support System"
                description="Access to resources and guidance when you need it most"
                delay={500}
              />
              <FeatureCard
                icon="heart-pulse"
                title="Wellness Journey"
                description="Track your physical and mental health improvements"
                delay={600}
              />
            </View>
          </View>

          {/* Enhanced Call to Action */}
          <Animated.View 
            entering={FadeInUp.delay(700).springify().damping(15)}
            style={styles.ctaSection}
          >
            <TouchableOpacity 
              style={[styles.button, isLoading && styles.buttonDisabled]} 
              onPress={handleComplete}
              activeOpacity={0.9}
              disabled={isLoading}
            >
              <LinearGradient
                colors={isLoading 
                  ? ['rgba(59, 130, 246, 0.5)', 'rgba(59, 130, 246, 0.4)'] 
                  : ['#3B82F6', '#2563EB', '#1D4ED8']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonGradient}
              >
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <MaterialCommunityIcons name="loading" size={22} color="#FFFFFF" />
                    <ThemedText style={styles.buttonText}>Setting up your journey...</ThemedText>
                  </View>
                ) : (
                  <View style={styles.buttonContent}>
                    <ThemedText style={styles.buttonText}>
                      Get SOBR Premium
                    </ThemedText>
                    <MaterialCommunityIcons name="arrow-right" size={22} color="#FFFFFF" />
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>
            
            <ThemedText style={styles.disclaimer}>
              Subscribe to unlock your complete recovery toolkit.{'\n'}Your journey to freedom starts with SOBR Premium.
            </ThemedText>
          </Animated.View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

function FeatureCard({ icon, title, description, delay }: { 
  icon: keyof typeof IconType.glyphMap;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).springify().damping(15)}
      style={styles.featureCard}
    >
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.04)']}
        style={styles.featureCardGradient}
      >
        <View style={styles.featureIconContainer}>
          <LinearGradient
            colors={['rgba(59, 130, 246, 0.3)', 'rgba(99, 102, 241, 0.2)']}
            style={styles.featureIconGradient}
          >
            <MaterialCommunityIcons name={icon} size={28} color="#3B82F6" />
          </LinearGradient>
        </View>
        <View style={styles.featureContent}>
          <ThemedText style={styles.featureTitle}>{title}</ThemedText>
          <ThemedText style={styles.featureDescription}>{description}</ThemedText>
        </View>
        <View style={styles.featureArrow}>
          <MaterialCommunityIcons name="chevron-right" size={20} color="rgba(59, 130, 246, 0.5)" />
        </View>
      </LinearGradient>
    </Animated.View>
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
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: height * 0.04,
    paddingBottom: height * 0.02,
    justifyContent: 'space-between',
  },
  particle: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 4,
  },
  header: {
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 16,
    paddingTop: 0,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    lineHeight: 38,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(59, 130, 246, 0.3)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.9,
    paddingHorizontal: 8,
    fontWeight: '500',
  },
  featuresSection: {
    gap: 20,
    paddingTop: 12,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 0.3,
    opacity: 0.9,
  },
  features: {
    gap: 16,
  },
  featureCard: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  featureCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  featureIconContainer: {
    marginRight: 16,
  },
  featureIconGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  featureContent: {
    flex: 1,
    gap: 4,
  },
  featureTitle: {
    fontSize: 16,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  featureDescription: {
    fontSize: 14,
    fontFamily: 'RethinkSans',
    color: '#9CA3AF',
    lineHeight: 20,
    fontWeight: '500',
  },
  featureArrow: {
    marginLeft: 16,
  },
  ctaSection: {
    gap: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  button: {
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  buttonDisabled: {
    shadowOpacity: 0.2,
    elevation: 6,
  },
  buttonGradient: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Geologica',
    fontWeight: 'bold',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  disclaimer: {
    fontSize: 14,
    fontFamily: 'RethinkSans',
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
    fontWeight: '500',
    opacity: 0.8,
  },
  devButtonContainer: {
    position: 'absolute',
    top: 120,
    right: 16,
    zIndex: 10,
  },
  devButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  devButtonText: {
    color: '#EF4444',
    fontSize: 12,
    fontFamily: 'Geologica',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});