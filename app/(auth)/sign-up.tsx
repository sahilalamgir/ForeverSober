import { StyleSheet, View, Alert, TouchableOpacity, Dimensions, ActivityIndicator, Platform, Animated as RNAnimated } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useSuperwall } from '@/hooks/useSuperwall';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, useEffect, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { AuthService, AuthUser } from '@/lib/auth';
import { useAuth } from '@/contexts/AuthContext';
import Animated, { FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import { useAlert } from '@/components/AlertProvider';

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
              duration: 12000 + Math.random() * 6000,
              useNativeDriver: true,
            }),
            RNAnimated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 100,
              duration: 12000 + Math.random() * 6000,
              useNativeDriver: true,
            }),
            RNAnimated.sequence([
              RNAnimated.timing(scale, {
                toValue: 1,
                duration: 2500,
                useNativeDriver: true,
              }),
              RNAnimated.timing(scale, {
                toValue: 0,
                duration: 2500,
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
    outputRange: [height + 40, -40],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.7, 0.7, 0],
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
        colors={['rgba(59, 130, 246, 0.5)', 'rgba(59, 130, 246, 0.2)']}
        style={styles.particleGradient}
      />
    </RNAnimated.View>
  );
};

export default function SignUp() {
  const { showPaywall, isSubscribed, checkSubscription } = useSuperwall();
  const router = useRouter();
  const { showAlert } = useAlert();
  const [loading, setLoading] = useState<'apple' | 'google' | null>(null);
  const { user } = useAuth();

  // Animated values for the main icon
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const glowIntensity = useSharedValue(0.3);

  useEffect(() => {
    // Gentle breathing animation
    scale.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 3000 }),
        withTiming(1, { duration: 3000 })
      ),
      -1,
      true
    );

    // Very slow rotation
    rotation.value = withRepeat(
      withTiming(360, { duration: 30000 }),
      -1,
      false
    );

    // Glow pulsing
    glowIntensity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 2500 }),
        withTiming(0.3, { duration: 2500 })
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
      transform: [{ scale: 1 + glowIntensity.value * 0.2 }],
    };
  });

  // Check if user is already subscribed and redirect accordingly
  useEffect(() => {
    if (user && isSubscribed) {
      console.log('User is already subscribed, redirecting to main app');
      router.replace('/');
    }
  }, [user, isSubscribed]);

  const handleAuthSuccess = async (user: AuthUser) => {
    try {
      console.log('Authentication successful for user:', user.email);
      
      // After successful authentication, redirect to onboarding loading
      console.log('Redirecting to onboarding loading page');
      router.push('/onboarding/loading');
    } catch (error) {
      console.error('Error after auth success:', error);
      showAlert({
        title: 'Error',
        message: 'Something went wrong. Please try again.',
        type: 'error',
        buttons: [
          {
            text: 'OK',
            onPress: () => console.log('User acknowledged error'),
            style: 'default',
          }
        ],
      });
    }
  };

  const handleAppleSignIn = async () => {
    if (Platform.OS !== 'ios') {
      showAlert({
        title: 'Not Available',
        message: 'Apple Sign-In is only available on iOS devices',
        type: 'warning',
        buttons: [{ text: 'OK', style: 'default' }],
      });
      return;
    }

    setLoading('apple');
    try {
      const user = await AuthService.signInWithApple();
      if (user) {
        await handleAuthSuccess(user);
      }
    } catch (error: any) {
      showAlert({
        title: 'Sign-In Failed',
        message: error.message || 'Apple Sign-In failed',
        type: 'error',
        buttons: [{ text: 'OK', style: 'default' }],
      });
    } finally {
      setLoading(null);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading('google');
    try {
      const user = await AuthService.signInWithGoogle();
      if (user) {
        await handleAuthSuccess(user);
      }
    } catch (error: any) {
      showAlert({
        title: 'Sign-In Failed',
        message: error.message || 'Google Sign-In failed',
        type: 'error',
        buttons: [{ text: 'OK', style: 'default' }],
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Black Background with Recovery Gradient */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      <LinearGradient
        colors={[
          'rgba(59, 130, 246, 0.12)',
          'rgba(0, 0, 0, 0.95)',
          'rgba(59, 130, 246, 0.08)',
          'rgba(0, 0, 0, 1)'
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Enhanced floating particles */}
      <View style={StyleSheet.absoluteFill}>
        {Array.from({ length: 6 }).map((_, index) => (
          <FloatingParticle key={index} delay={index * 2000} />
        ))}
      </View>

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Header Section */}
          <Animated.View 
            style={styles.header}
            entering={FadeInDown.delay(300).springify()}
          >
            {/* Main Icon with Enhanced Animation */}
            <View style={styles.iconWrapper}>
              {/* Outer glow effect */}
              <Animated.View style={[styles.outerGlow, glowStyle]} />
              
              {/* Main icon container */}
              <Animated.View style={[styles.iconContainer, animatedIconStyle]}>
                <LinearGradient
                  colors={['rgba(59, 130, 246, 0.25)', 'rgba(59, 130, 246, 0.1)']}
                  style={styles.iconGradient}
                >
                  <View style={styles.iconInner}>
                    <MaterialCommunityIcons name="glass-cocktail-off" size={36} color="#3B82F6" />
                  </View>
                </LinearGradient>
              </Animated.View>
            </View>

            <ThemedText style={styles.title}>
              Welcome to{'\n'}SOBR
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Your journey to freedom starts here.{'\n'}Sign in to begin your recovery.
            </ThemedText>
          </Animated.View>

          {/* Sign-In Buttons */}
          <Animated.View 
            style={styles.buttons}
            entering={FadeInUp.delay(600).springify()}
          >
            {/* Apple Sign-In Button */}
            {Platform.OS === 'ios' && (
              <TouchableOpacity 
                style={styles.button} 
                onPress={handleAppleSignIn}
                disabled={loading !== null}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.05)']}
                  style={styles.buttonGradient}
                >
                  {loading === 'apple' ? (
                    <ActivityIndicator color="#3B82F6" size="small" />
                  ) : (
                    <>
                      <View style={styles.buttonIconContainer}>
                        <MaterialCommunityIcons name="apple" size={24} color="#3B82F6" />
                      </View>
                      <ThemedText style={styles.buttonText}>Continue with Apple</ThemedText>
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            )}

            {/* Google Sign-In Button */}
            <TouchableOpacity 
              style={styles.button}
              onPress={handleGoogleSignIn}
              disabled={loading !== null}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.05)']}
                style={styles.buttonGradient}
              >
                {loading === 'google' ? (
                  <ActivityIndicator color="#3B82F6" size="small" />
                ) : (
                  <>
                    <View style={styles.buttonIconContainer}>
                      <MaterialCommunityIcons name="google" size={24} color="#3B82F6" />
                    </View>
                    <ThemedText style={styles.buttonText}>Continue with Google</ThemedText>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Footer */}
          <Animated.View 
            style={styles.footer}
            entering={FadeInUp.delay(800).springify()}
          >
            <ThemedText style={styles.footerText}>
              By continuing, you agree to our{' '}
              <ThemedText 
                style={styles.linkText}
                onPress={() => router.push('/(legal)/terms-of-service')}
              >
                Terms of Service
              </ThemedText>
              {' '}and{' '}
              <ThemedText 
                style={styles.linkText}
                onPress={() => router.push('/(legal)/privacy-policy')}
              >
                Privacy Policy
              </ThemedText>
            </ThemedText>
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
    paddingHorizontal: 28,
  },
  content: {
    flex: 1,
    paddingTop: height * 0.08,
    justifyContent: 'space-between',
  },
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 2,
  },
  header: {
    alignItems: 'center',
    gap: 24,
    paddingTop: height * 0.05,
  },
  iconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerGlow: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    top: -15,
    left: -15,
  },
  iconContainer: {
    alignSelf: 'center',
  },
  iconGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 12,
  },
  iconInner: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  title: {
    fontSize: 36,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.5,
    lineHeight: 42,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 17,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 24,
    paddingHorizontal: 20,
    fontWeight: '500',
  },
  buttons: {
    gap: 20,
    paddingHorizontal: 8,
    alignSelf: 'center',
    width: '100%',
  },
  button: {
    width: '100%',
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    gap: 14,
  },
  buttonIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Geologica',
    letterSpacing: 0.4,
    fontWeight: 'bold',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: height * 0.04,
  },
  footerText: {
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 18,
    fontFamily: 'RethinkSans',
    fontWeight: '500',
  },
  linkText: {
    color: '#3B82F6',
    fontSize: 13,
    fontFamily: 'RethinkSans',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});