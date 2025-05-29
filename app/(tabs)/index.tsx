import { StyleSheet, View, TouchableOpacity, Dimensions, Animated, Platform, ActionSheetIOS, Alert } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { useAuth } from '@/contexts/AuthContext';

const { height, width } = Dimensions.get('window');

// Enhanced floating particle component for recovery theme
const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 18000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 80,
              duration: 18000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 4000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 4000,
                useNativeDriver: true,
              }),
            ]),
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
    outputRange: [height + 30, -30],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.4, 0.4, 0],
  });

  return (
    <Animated.View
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
    </Animated.View>
  );
};

export default function HomeScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [buttonScale] = useState(() => new Animated.Value(1));

  const handleSignOut = async () => {
    try {
      await signOut();
      await AsyncStorage.removeItem('hasCompletedOnboarding');
      router.replace('/(auth)/sign-up');
    } catch (err) {
      console.error('Error signing out:', err);
      Alert.alert('Error', 'Failed to sign out completely. Please try again.');
    }
  };

  const handleSettings = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Cancel', 'Sign Out', 'Delete Account', 'Privacy Policy', 'Terms of Service'],
          cancelButtonIndex: 0,
          destructiveButtonIndex: 2,
        },
        async (buttonIndex) => {
          switch (buttonIndex) {
            case 1:
              handleSignOut();
              break;
            case 2:
              Alert.alert(
                'Delete Account',
                'Are you sure you want to delete your account? This action cannot be undone.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { 
                    text: 'Delete', 
                    style: 'destructive',
                    onPress: async () => {
                      try {
                        await signOut();
                        router.replace('/');
                      } catch (error) {
                        Alert.alert('Error', 'Failed to delete account. Please try again.');
                      }
                    }
                  }
                ]
              );  
              break;
            case 3:
              router.push('/(legal)/privacy-policy');
              break;
            case 4:
              router.push('/(legal)/terms-of-service');
              break;
          }
        }
      );
    } else {
      Alert.alert(
        'Settings',
        '',
        [
          { text: 'Sign Out', onPress: handleSignOut },
          { 
            text: 'Delete Account', 
            style: 'destructive',
            onPress: () => {
              Alert.alert(
                'Delete Account',
                'Are you sure you want to delete your account? This action cannot be undone.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { 
                    text: 'Delete', 
                    style: 'destructive',
                    onPress: async () => {
                      try {
                        await signOut();
                        router.replace('/');
                      } catch (error) {
                        Alert.alert('Error', 'Failed to delete account. Please try again.');
                      }
                    }
                  }
                ]
              );
            }
          },
          { 
            text: 'Privacy Policy', 
            onPress: () => router.push('/(legal)/privacy-policy')
          },
          { 
            text: 'Terms of Service', 
            onPress: () => router.push('/(legal)/terms-of-service')
          },
          { text: 'Cancel', style: 'cancel' }
        ]
      );
    }
  };

  const handleStartJourney = () => {
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.96,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // TODO: Navigate to recovery journey/tracking screen
    Alert.alert('Coming Soon', 'Recovery tracking features are being developed!');
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Black Background with Recovery Gradient */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      <LinearGradient
        colors={[
          'rgba(59, 130, 246, 0.15)',
          'rgba(0, 0, 0, 0.95)',
          'rgba(59, 130, 246, 0.1)',
          'rgba(0, 0, 0, 1)'
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Enhanced floating particles */}
      <View style={StyleSheet.absoluteFill}>
        {Array.from({ length: 8 }).map((_, index) => (
          <FloatingParticle key={index} delay={index * 2500} />
        ))}
      </View>

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <ThemedText style={styles.welcomeText}>Welcome back</ThemedText>
              <ThemedText style={styles.userText}>{user?.name || 'Ready for freedom?'}</ThemedText>
            </View>
            <TouchableOpacity style={styles.settingsButton} onPress={handleSettings}>
              <MaterialCommunityIcons name="cog" size={24} color="#E5E7EB" />
            </TouchableOpacity>
          </View>

          {/* Main Content */}
          <View style={styles.mainContent}>
            {/* Title Section */}
            <View style={styles.titleSection}>
              <ThemedText style={styles.title}>
                Your Journey to{'\n'}Freedom
              </ThemedText>
              <ThemedText style={styles.subtitle}>
                Break free from alcohol with personalized support,{'\n'}daily tracking, and a community that understands
              </ThemedText>
            </View>

            {/* Recovery Features Grid */}
            <View style={styles.featuresGrid}>
              <View style={styles.featureRow}>
                <FeatureCard 
                  icon="chart-line" 
                  title="Daily Tracking" 
                  color="#10B981"
                />
                <FeatureCard 
                  icon="account-group" 
                  title="Community" 
                  color="#3B82F6"
                />
              </View>
              <View style={styles.featureRow}>
                <FeatureCard 
                  icon="meditation" 
                  title="Wellness Tools" 
                  color="#8B5CF6"
                />
                <FeatureCard 
                  icon="trophy" 
                  title="Milestones" 
                  color="#F59E0B"
                />
              </View>
            </View>

            {/* Start Journey Button */}
            <View style={styles.buttonContainer}>
              <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                <TouchableOpacity
                  onPress={handleStartJourney}
                  style={styles.journeyButton}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['#3B82F6', '#2563EB', '#1D4ED8']}
                    style={styles.buttonGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <View style={styles.buttonContent}>
                      <View style={styles.buttonIconContainer}>
                        <MaterialCommunityIcons name="glass-cocktail-off" size={20} color="#FFFFFF" />
                      </View>
                      <ThemedText style={styles.buttonText}>Continue My Recovery</ThemedText>
                      <View style={styles.arrowContainer}>
                        <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
              
              {/* Button description */}
              <ThemedText style={styles.buttonDescription}>
                Track your progress and celebrate every milestone
              </ThemedText>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

// Recovery Feature Card Component
function FeatureCard({ icon, title, color }: { icon: string; title: string; color: string }) {
  return (
    <View style={styles.featureCard}>
      <View style={[styles.featureIconContainer, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={icon as any} size={20} color="#FFFFFF" />
      </View>
      <ThemedText style={styles.featureTitle}>{title}</ThemedText>
    </View>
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
    paddingHorizontal: 20,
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerLeft: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    fontFamily: 'RethinkSans',
    color: '#9CA3AF',
    marginBottom: 4,
    fontWeight: '500',
  },
  userText: {
    fontSize: 24,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 20,
    justifyContent: 'flex-start',
  },
  titleSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 16,
    lineHeight: 38,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    textAlign: 'center',
    lineHeight: 24,
    letterSpacing: 0.2,
    fontWeight: '500',
  },
  featuresGrid: {
    width: '100%',
    gap: 16,
    marginBottom: 50,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 16,
  },
  featureCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  featureIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 2,
  },
  featureTitle: {
    fontSize: 14,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    fontWeight: '600',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 20,
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
  },
  journeyButton: {
    width: '100%',
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
    marginBottom: 8,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontFamily: 'Geologica',
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  buttonIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDescription: {
    color: '#9CA3AF',
    fontSize: 12,
    fontFamily: 'RethinkSans',
    textAlign: 'center',
    opacity: 0.8,
    fontWeight: '500',
  },
});

