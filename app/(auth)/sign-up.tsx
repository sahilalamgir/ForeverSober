import { StyleSheet, View, TouchableOpacity, Dimensions, ActivityIndicator, Platform, Animated, Text } from 'react-native';
import { useSuperwall } from '@/hooks/useSuperwall';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { AuthService, AuthUser } from '@/lib/auth';
import { useAuth } from '@/contexts/AuthContext';
import { StatusBar } from 'expo-status-bar';
import { useAlert } from '@/components/AlertProvider';

const { height } = Dimensions.get('window');

export default function SignUp() {
  const { showPaywall, isSubscribed, checkSubscription } = useSuperwall();
  const router = useRouter();
  const { showAlert } = useAlert();
  const [loading, setLoading] = useState<'apple' | 'google' | null>(null);
  const { user } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Simple entrance animation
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
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Clean solid background matching onboarding pages */}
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
            {/* Simple icon */}
            <View style={styles.iconContainer}>
              <Ionicons name="heart" size={80} color="#0071F7" />
            </View>
            
            <Text style={styles.title}>
              Welcome to{'\n'}ForeverSober
            </Text>
            
            <Text style={styles.subtitle}>
              Your journey to freedom starts here.{'\n'}Sign in to begin your recovery.
            </Text>
          </Animated.View>

          {/* Sign-In Buttons */}
          <Animated.View
            style={[
              styles.buttonsContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Apple Sign-In Button */}
            {Platform.OS === 'ios' && (
              <TouchableOpacity 
                style={styles.signInButton} 
                onPress={handleAppleSignIn}
                disabled={loading !== null}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#0071F7', '#0071F7']}
                  style={styles.buttonGradient}
                >
                  {loading === 'apple' ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <>
                      <Ionicons name="logo-apple" size={24} color="#FFFFFF" />
                      <Text style={styles.buttonText}>Continue with Apple</Text>
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            )}

            {/* Google Sign-In Button */}
            <TouchableOpacity 
              style={styles.signInButton}
              onPress={handleGoogleSignIn}
              disabled={loading !== null}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#0071F7', '#0071F7']}
                style={styles.buttonGradient}
              >
                {loading === 'google' ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <>
                    <Ionicons name="logo-google" size={24} color="#FFFFFF" />
                    <Text style={styles.buttonText}>Continue with Google</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Footer */}
          <Animated.View
            style={[
              styles.footer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.footerText}>
              By continuing, you agree to our{' '}
              <Text 
                style={styles.linkText}
                onPress={() => router.push('/(legal)/terms-of-service')}
              >
                Terms of Service
              </Text>
              {' '}and{' '}
              <Text 
                style={styles.linkText}
                onPress={() => router.push('/(legal)/privacy-policy')}
              >
                Privacy Policy
              </Text>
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
    paddingTop: height * 0.1,
    paddingBottom: height * 0.05,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    gap: 24,
  },
  iconContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 38,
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
  buttonsContainer: {
    gap: 16,
    paddingHorizontal: 0,
  },
  signInButton: {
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
  buttonGradient: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  footer: {
    paddingHorizontal: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    opacity: 0.6,
  },
  linkText: {
    color: '#0071F7',
    fontSize: 14,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});