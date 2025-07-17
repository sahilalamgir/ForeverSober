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

// Cleaner floating particle component
const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new RNAnimated.Value(0)).current;
  const translateX = useRef(new RNAnimated.Value(0)).current;
  const scale = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.parallel([
            RNAnimated.timing(animValue, {
              toValue: 1,
              duration: 15000 + Math.random() * 5000,
              useNativeDriver: true,
            }),
            RNAnimated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 60,
              duration: 15000 + Math.random() * 5000,
              useNativeDriver: true,
            }),
            RNAnimated.sequence([
              RNAnimated.timing(scale, {
                toValue: 1,
                duration: 4000,
                useNativeDriver: true,
              }),
              RNAnimated.timing(scale, {
                toValue: 0.2,
                duration: 4000,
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
    outputRange: [0, 0.6, 0.6, 0],
  });

  return (
    <RNAnimated.View
      style={[
        styles.particle,
        {
          transform: [{ translateY }, { translateX }, { scale }],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <View style={styles.particleCircle} />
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
  
  // SINGLE SOURCE OF TRUTH: Only use Superwall's subscription status
  const effectiveSubscriptionStatus = isTestUser || isSubscribed;
  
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
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Clean gradient background */}
      <LinearGradient
        colors={[
          '#0F172A',
          '#1E293B',
          '#0F172A',
        ]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Subtle floating particles */}
      <View style={StyleSheet.absoluteFill}>
        {Array.from({ length: 8 }).map((_, index) => (
          <FloatingParticle key={index} delay={index * 1000} />
        ))}
      </View>

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Header Section */}
          <Animated.View 
            style={styles.header}
            entering={FadeInUp.delay(200).springify()}
          >
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={['#3B82F6', '#1D4ED8']}
                style={styles.logoGradient}
              >
                <MaterialCommunityIcons name="heart-pulse" size={32} color="#FFFFFF" />
              </LinearGradient>
            </View>
            
            <ThemedText style={styles.title}>
              Welcome to SOBR
            </ThemedText>
            
            <ThemedText style={styles.subtitle}>
              Your personalized recovery companion is ready to support your journey to freedom.
            </ThemedText>
          </Animated.View>

          {/* Features Grid */}
          <Animated.View 
            style={styles.featuresContainer}
            entering={FadeInUp.delay(400).springify()}
          >
            <ThemedText style={styles.featuresTitle}>What's included</ThemedText>
            
            <View style={styles.featuresGrid}>
              <FeatureItem
                icon="chart-line"
                title="Progress Tracking"
                description="Monitor your journey"
                delay={500}
              />
              <FeatureItem
                icon="brain"
                title="AI Tasks"
                description="Personalized daily goals"
                delay={600}
              />
              <FeatureItem
                icon="book-open-page-variant"
                title="Recovery Resources"
                description="Expert guides & education"
                delay={700}
              />
              <FeatureItem
                icon="dumbbell"
                title="Craving Exercises"
                description="Overcome urges"
                delay={800}
              />
            </View>
            
            {/* Highlight Resources Section */}
            <Animated.View 
              style={styles.resourcesHighlight}
              entering={FadeInUp.delay(900).springify()}
            >
              <View style={styles.resourcesHeader}>
                <MaterialCommunityIcons name="library" size={24} color="#3B82F6" />
                <ThemedText style={styles.resourcesTitle}>Comprehensive Recovery Resources</ThemedText>
              </View>
              <ThemedText style={styles.resourcesDescription}>
                Access expert-written guides covering everything from understanding alcohol addiction to building healthy coping mechanisms. Our resources include:
              </ThemedText>
              <View style={styles.resourcesList}>
                <View style={styles.resourceItem}>
                  <MaterialCommunityIcons name="flask" size={16} color="#10B981" />
                  <ThemedText style={styles.resourceItemText}>Science of alcohol & addiction</ThemedText>
                </View>
                <View style={styles.resourceItem}>
                  <MaterialCommunityIcons name="trophy" size={16} color="#10B981" />
                  <ThemedText style={styles.resourceItemText}>Benefits of quitting alcohol</ThemedText>
                </View>
                <View style={styles.resourceItem}>
                  <MaterialCommunityIcons name="map" size={16} color="#10B981" />
                  <ThemedText style={styles.resourceItemText}>Proven quitting strategies</ThemedText>
                </View>
                <View style={styles.resourceItem}>
                  <MaterialCommunityIcons name="heart" size={16} color="#10B981" />
                  <ThemedText style={styles.resourceItemText}>Healthy coping mechanisms</ThemedText>
                </View>
              </View>
            </Animated.View>
          </Animated.View>

          {/* CTA Section */}
          <Animated.View 
            style={styles.ctaContainer}
            entering={FadeInUp.delay(900).springify()}
          >
            <TouchableOpacity 
              style={styles.primaryButton} 
              onPress={handleComplete}
              activeOpacity={0.9}
              disabled={isLoading}
            >
              <LinearGradient
                colors={isLoading ? ['#6B7280', '#4B5563'] : ['#3B82F6', '#1D4ED8']}
                style={styles.buttonGradient}
              >
                {isLoading ? (
                  <View style={styles.loadingContent}>
                    <MaterialCommunityIcons name="loading" size={20} color="#FFFFFF" />
                    <ThemedText style={styles.buttonText}>Setting up...</ThemedText>
                  </View>
                ) : (
                  <View style={styles.buttonContent}>
                    <ThemedText style={styles.buttonText}>Get Started</ThemedText>
                    <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>
            
            <ThemedText style={styles.disclaimer}>
              Start your recovery journey with SOBR Premium
            </ThemedText>
          </Animated.View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

function FeatureItem({ icon, title, description, delay }: { 
  icon: keyof typeof IconType.glyphMap;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).springify()}
      style={styles.featureItem}
    >
      <View style={styles.featureIconContainer}>
        <MaterialCommunityIcons name={icon} size={20} color="#3B82F6" />
      </View>
      <ThemedText style={styles.featureItemTitle}>{title}</ThemedText>
      <ThemedText style={styles.featureItemDescription}>{description}</ThemedText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
  },
  particleCircle: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(59, 130, 246, 0.4)',
  },
  header: {
    alignItems: 'center',
    gap: 16,
    marginBottom: 40,
  },
  logoContainer: {
    marginBottom: 16,
  },
  logoGradient: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    fontSize: 25,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: 'RethinkSans',
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
    fontWeight: '400',
  },
  featuresContainer: {
    marginBottom: 50,
  },
  featuresTitle: {
    fontSize: 18,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 24,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  featureItem: {
    width: (width - 72) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
    minHeight: 120,
  },
  featureIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  featureItemTitle: {
    fontSize: 13,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  featureItemDescription: {
    fontSize: 11,
    fontFamily: 'RethinkSans',
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 14,
  },
  ctaContainer: {
    gap: 12,
    alignItems: 'center',
  },
  primaryButton: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  loadingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Geologica',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  disclaimer: {
    fontSize: 14,
    fontFamily: 'RethinkSans',
    color: '#64748B',
    textAlign: 'center',
    fontWeight: '400',
  },
  resourcesHighlight: {
    marginTop: 40,
    padding: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
  },
  resourcesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  resourcesTitle: {
    fontSize: 18,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    fontWeight: '600',
  },
  resourcesDescription: {
    fontSize: 14,
    fontFamily: 'RethinkSans',
    color: '#94A3B8',
    lineHeight: 20,
    marginBottom: 16,
  },
  resourcesList: {
    gap: 8,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  resourceItemText: {
    fontSize: 13,
    fontFamily: 'RethinkSans',
    color: '#94A3B8',
  },
});