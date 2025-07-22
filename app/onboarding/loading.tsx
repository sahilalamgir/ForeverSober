import { StyleSheet, View, Dimensions, Animated, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useNavigation } from "expo-router";
import { useEffect, useState, useRef } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { StatusBar } from "expo-status-bar";

const { height } = Dimensions.get("window");

const LOADING_DURATION = 3000; // 3 seconds

const LOADING_MESSAGES = [
  "Setting up your recovery plan...",
  "Personalizing your journey...",
  "Almost ready...",
];

export default function LoadingScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { setIsOnboarded } = useOnboarding();
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    navigation.setOptions({
      gestureEnabled: false,
      headerShown: false,
    });

    // Simple fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Progress animation
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: LOADING_DURATION,
      useNativeDriver: false,
    }).start();

    // Change messages
    const messageInterval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, LOADING_DURATION / LOADING_MESSAGES.length);

    const timer = setTimeout(async () => {
      // Set user as onboarded first
      await setIsOnboarded(true);
      // Then redirect to final onboarding page
      router.replace("/onboarding/final");
    }, LOADING_DURATION);

    return () => {
      clearTimeout(timer);
      clearInterval(messageInterval);
    };
  }, []);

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
          {/* Simple animated content */}
          <Animated.View
            style={[
              styles.centerContainer,
              {
                opacity: fadeAnim,
              },
            ]}
          >
            {/* Simple loading icon */}
            <View style={styles.iconContainer}>
              <Ionicons name="hourglass" size={80} color="#0071F7" />
            </View>

            {/* Title */}
            <Text style={styles.title}>
              Setting Up Your{'\n'}Recovery Journey
            </Text>

            {/* Loading message */}
            <Text style={styles.subtitle}>
              {LOADING_MESSAGES[currentMessageIndex]}
            </Text>

            {/* Simple progress bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBackground}>
                <Animated.View
                  style={[
                    styles.progressBar,
                    {
                      width: progressAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0%', '100%'],
                      }),
                    },
                  ]}
                />
              </View>
            </View>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  centerContainer: {
    alignItems: 'center',
    gap: 40,
  },
  iconContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.8,
  },
  progressContainer: {
    width: '100%',
    maxWidth: 280,
    alignItems: 'center',
  },
  progressBackground: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#0071F7',
    borderRadius: 2,
  },
});
