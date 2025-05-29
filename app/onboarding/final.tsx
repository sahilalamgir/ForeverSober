import { StyleSheet, View, Dimensions, Vibration, Animated as RNAnimated } from 'react-native';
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

const { height, width } = Dimensions.get('window');

// Enhanced floating particle component for recovery theme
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
              duration: 10000 + Math.random() * 5000,
              useNativeDriver: true,
            }),
            RNAnimated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 80,
              duration: 10000 + Math.random() * 5000,
              useNativeDriver: true,
            }),
            RNAnimated.sequence([
              RNAnimated.timing(scale, {
                toValue: 1,
                duration: 2000,
                useNativeDriver: true,
              }),
              RNAnimated.timing(scale, {
                toValue: 0,
                duration: 2000,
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
    outputRange: [height + 30, -30],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.8, 0.8, 0],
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
      <LinearGradient
        colors={['rgba(59, 130, 246, 0.6)', 'rgba(59, 130, 246, 0.2)']}
        style={styles.particleGradient}
      />
    </RNAnimated.View>
  );
};

export default function FinalScreen() {
  const { setIsOnboarded } = useOnboarding();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  // Animated values for the main icon
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const glowIntensity = useSharedValue(0.4);

  useEffect(() => {
    // Gentle breathing animation
    scale.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 2500 }),
        withTiming(1, { duration: 2500 })
      ),
      -1,
      true
    );

    // Slow rotation
    rotation.value = withRepeat(
      withTiming(360, { duration: 25000 }),
      -1,
      false
    );

    // Glow pulsing
    glowIntensity.value = withRepeat(
      withSequence(
        withTiming(0.7, { duration: 2000 }),
        withTiming(0.4, { duration: 2000 })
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
      transform: [{ scale: 1 + glowIntensity.value * 0.3 }],
    };
  });

  const handleComplete = async () => {
    if (isLoading) return;
    
    try {
      setIsLoading(true);
      
      // Add vibration feedback
      Vibration.vibrate(100);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      await setIsOnboarded(true);
      router.replace('/(auth)/sign-up');
    } catch (error) {
      console.error('Error in handleComplete:', error);
      Vibration.vibrate([0, 100, 50, 100]);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Black Background with Recovery Gradient */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      <LinearGradient
        colors={[
          'rgba(59, 130, 246, 0.1)',
          'rgba(0, 0, 0, 0.95)',
          'rgba(59, 130, 246, 0.08)',
          'rgba(0, 0, 0, 1)'
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Enhanced floating particles */}
      <View style={StyleSheet.absoluteFill}>
        {Array.from({ length: 8 }).map((_, index) => (
          <FloatingParticle key={index} delay={index * 1200} />
        ))}
      </View>

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Main Icon with Enhanced Animation */}
          <Animated.View 
            style={[styles.iconWrapper]}
            entering={FadeInDown.delay(200).springify()}
          >
            {/* Outer glow effect */}
            <Animated.View style={[styles.outerGlow, glowStyle]} />
            
            {/* Main icon container */}
            <Animated.View style={[styles.iconContainer, animatedIconStyle]}>
              <LinearGradient
                colors={['rgba(59, 130, 246, 0.25)', 'rgba(59, 130, 246, 0.1)']}
                style={styles.iconGradient}
              >
                <View style={styles.iconInner}>
                  <MaterialCommunityIcons name="glass-cocktail-off" size={40} color="#3B82F6" />
                </View>
              </LinearGradient>
            </Animated.View>
          </Animated.View>

          {/* Header Section */}
          <Animated.View 
            style={styles.header}
            entering={FadeInUp.delay(400).springify()}
          >
            <ThemedText style={styles.title}>
              🎉 Welcome to SOBR!
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Your journey to freedom starts now.{'\n'}Every step forward is a victory.
            </ThemedText>
          </Animated.View>

          {/* Feature Cards */}
          <View style={styles.features}>
            <FeatureCard
              icon="chart-line"
              title="Daily Tracking"
              description="Monitor your progress and celebrate milestones"
              delay={600}
            />
            <FeatureCard
              icon="account-group"
              title="Community Support"
              description="Connect with others on the same journey"
              delay={700}
            />
            <FeatureCard
              icon="heart-pulse"
              title="Wellness Tools"
              description="Guided meditations and coping strategies"
              delay={800}
            />
          </View>

          {/* Call to Action */}
          <Animated.View 
            entering={FadeInUp.delay(900).springify()}
            style={styles.ctaSection}
          >
            <TouchableOpacity 
              style={[styles.button, isLoading && styles.buttonDisabled]} 
              onPress={handleComplete}
              activeOpacity={0.9}
              disabled={isLoading}
            >
              <LinearGradient
                colors={isLoading ? ['rgba(59, 130, 246, 0.5)', 'rgba(59, 130, 246, 0.4)'] : ['#3B82F6', '#2563EB']}
                style={styles.buttonGradient}
              >
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <MaterialCommunityIcons name="loading" size={20} color="#FFFFFF" />
                    <ThemedText style={styles.buttonText}>Setting up...</ThemedText>
                  </View>
                ) : (
                  <View style={styles.buttonContent}>
                    <ThemedText style={styles.buttonText}>
                      Start My Recovery
                    </ThemedText>
                    <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>
            
            <ThemedText style={styles.disclaimer}>
              Take the first step towards a healthier, happier you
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
      entering={FadeInDown.delay(delay).springify()}
      style={styles.featureCard}
    >
      <View style={styles.featureIconContainer}>
        <LinearGradient
          colors={['rgba(59, 130, 246, 0.2)', 'rgba(59, 130, 246, 0.1)']}
          style={styles.featureIconGradient}
        >
          <MaterialCommunityIcons name={icon} size={24} color="#3B82F6" />
        </LinearGradient>
      </View>
      <View style={styles.featureContent}>
        <ThemedText style={styles.featureTitle}>{title}</ThemedText>
        <ThemedText style={styles.featureDescription}>{description}</ThemedText>
      </View>
      <View style={styles.featureArrow}>
        <MaterialCommunityIcons name="chevron-right" size={18} color="rgba(59, 130, 246, 0.4)" />
      </View>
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
    paddingHorizontal: 28,
    paddingTop: height * 0.05,
    paddingBottom: height * 0.04,
    justifyContent: 'space-between',
  },
  particle: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 2.5,
  },
  iconWrapper: {
    alignSelf: 'center',
    position: 'relative',
  },
  outerGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    top: -25,
    left: -25,
  },
  iconContainer: {
    alignSelf: 'center',
  },
  iconGradient: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 12,
  },
  iconInner: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  header: {
    alignItems: 'center',
    gap: 16,
  },
  title: {
    fontSize: 30,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    lineHeight: 36,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 17,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.9,
    paddingHorizontal: 20,
    fontWeight: '500',
  },
  features: {
    gap: 16,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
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
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  featureContent: {
    flex: 1,
    gap: 4,
  },
  featureTitle: {
    fontSize: 17,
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
    marginLeft: 12,
  },
  ctaSection: {
    gap: 16,
  },
  button: {
    borderRadius: 30,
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
    gap: 12,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontFamily: 'Geologica',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  disclaimer: {
    fontSize: 14,
    fontFamily: 'RethinkSans',
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
    fontWeight: '500',
  },
});