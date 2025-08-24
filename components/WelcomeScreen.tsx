import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

interface WelcomeScreenProps {
  userName?: string;
  onContinue: () => void;
}

export default function WelcomeScreen({ userName = "User", onContinue }: WelcomeScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const bannerSlideAnim = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    // Entrance animation
    Animated.sequence([
      // Fade in the main content
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      // Then slide in the banner
      Animated.timing(bannerSlideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleContinue = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onContinue();
  };

  const WelcomeBanner = () => (
    <Animated.View 
      style={[
        styles.bannerContainer,
        {
          transform: [{ translateY: bannerSlideAnim }],
        },
      ]}
    >
      <View style={styles.banner}>
        <View style={styles.bannerFlags}>
          {['W', 'E', 'L', 'C', 'O', 'M', 'E'].map((letter, index) => (
            <View key={index} style={[styles.flag, { backgroundColor: getBannerColor(index) }]}>
              <Text style={styles.flagLetter}>{letter}</Text>
            </View>
          ))}
        </View>
      </View>
    </Animated.View>
  );

  const getBannerColor = (index: number) => {
    const colors = ['#87CEEB', '#B0E0E6', '#4682B4', '#00BFFF', '#87CEFA', '#B0C4DE', '#4682B4'];
    return colors[index % colors.length];
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <LinearGradient
        colors={['#0B0D24', '#0B0D24']}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Welcome Banner */}
          <WelcomeBanner />

          {/* Main Content */}
          <Animated.View
            style={[
              styles.mainContent,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Celebration Icon */}
            <View style={styles.celebrationContainer}>
              <Text style={styles.celebrationIcon}>🌟</Text>
            </View>

            {/* Main Message */}
            <Text style={styles.congratsText}>
              Congratulations on taking the{'\n'}first step, {userName}!
            </Text>
            
            <Text style={styles.celebrationIconSmall}>✨</Text>

            <Text style={styles.messageText}>
              We're excited to join you on your journey to{'\n'}change your relationship with alcohol and{'\n'}become the best version of yourself!
            </Text>

            {/* Continue Button */}
            <TouchableOpacity
              style={styles.continueButton}
              onPress={handleContinue}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#0071F7', '#0071F7']}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Let's do it!</Text>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  bannerContainer: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  banner: {
    alignItems: 'center',
  },
  bannerFlags: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  flag: {
    width: 40,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    position: 'relative',
  },
  flagLetter: {
    fontSize: 18,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  celebrationContainer: {
    marginBottom: 30,
  },
  celebrationIcon: {
    fontSize: 40,
    textAlign: 'center',
  },
  congratsText: {
    fontSize: 24,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 20,
  },
  celebrationIconSmall: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 24,
  },
  messageText: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'normal',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 50,
    paddingHorizontal: 10,
  },
  continueButton: {
    width: width - 40,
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