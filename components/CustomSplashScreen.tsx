import React, { useEffect, useState } from 'react';
import { View, Image, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as SplashScreen from 'expo-splash-screen';

interface CustomSplashScreenProps {
  onFinish: () => void;
}

const { width, height } = Dimensions.get('window');

export default function CustomSplashScreen({ onFinish }: CustomSplashScreenProps) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
      // Hide the native splash screen once our custom one is ready
      SplashScreen.hideAsync();
    }, 100);

    // Auto-finish after 2 seconds
    const finishTimer = setTimeout(() => {
      onFinish();
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  if (!showContent) {
    return null;
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1A3880', '#1A3880']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/images/icon.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.brandText}>ForeverSober</Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 200,
    height: 200,
  },
  brandText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#4798FF',
    letterSpacing: 3.2, // 10% of font size for letter spacing
    textAlign: 'center',
    fontFamily: 'Jost_700Bold',
  },
});