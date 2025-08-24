import { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  Image,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import * as StoreReview from "expo-store-review";

const { height } = Dimensions.get("window");

export default function CustomPlanLoadingScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const bubbleAnim = useRef(new Animated.Value(0)).current;
  const loadingAnim = useRef(new Animated.Value(0)).current;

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
      Animated.timing(bubbleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    // Start loading animation after entrance
    setTimeout(() => {
      Animated.timing(loadingAnim, {
        toValue: 1,
        duration: 10000, // 10 seconds
        useNativeDriver: false,
      }).start(() => {
        // Auto-navigate after loading completes
        setTimeout(() => {
          router.push("/onboarding/plan-confirmation");
        }, 500);
      });
    }, 1500);

    // Show rating popup after 2 seconds
    const ratingTimer = setTimeout(() => {
      showRatingPopup();
    }, 3000);

    return () => clearTimeout(ratingTimer);
  }, []);


  const showRatingPopup = async () => {
    try {
      // Check if in-app review is available
      const isAvailable = await StoreReview.isAvailableAsync();
      
      if (isAvailable) {
        // Request the native in-app review
        await StoreReview.requestReview();
      } else {
        // Fallback: Show alert directing to store
        Alert.alert(
          "Rate ForeverSober",
          "Would you like to rate ForeverSober in the App Store?",
          [
            { text: "Not Now", style: "cancel" },
            { 
              text: "Rate App", 
              onPress: () => {
                // This would open the App Store for rating
                // The exact URL would need to be configured for your app
                console.log("Opening App Store for rating");
              }
            },
          ]
        );
      }
    } catch (error) {
      console.error("Error requesting review:", error);
    }
  };

  const handleBack = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Haptics not available, continue
    }
    router.back();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background */}
      <LinearGradient
        colors={['#0B0D24', '#0B0D24']}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.content}>
          {/* Progress Section */}
          <View style={styles.progressSection}>
            <Text style={styles.sectionTitle}>Custom Plan</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressSegment, styles.filledSegment]} />
              <View style={styles.progressDivider} />
              <View style={[styles.progressSegment, styles.filledSegment]} />
              <View style={styles.progressDivider} />
              <View style={[styles.progressSegment, styles.filledSegment]} />
              <View style={styles.progressDivider} />
              <View style={styles.progressSegment} />
            </View>
          </View>

          {/* Otto and Speech Bubble Section */}
          <Animated.View
            style={[
              styles.centerSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Speech Bubble */}
            <Animated.View
              style={[
                styles.speechBubbleContainer,
                {
                  opacity: bubbleAnim,
                  transform: [
                    {
                      scale: bubbleAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.8, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              <View style={styles.speechBubble}>
                <Text style={styles.speechText}>
                  Let's create a custom plan{'\n'}just for you!
                </Text>
              </View>
              <View style={styles.speechTail} />
            </Animated.View>

            {/* Otto Image */}
            <View style={styles.ottoContainer}>
              <Image
                source={require('../../assets/images/otto-happy.png')}
                style={styles.otto}
                resizeMode="contain"
              />
            </View>
          </Animated.View>

          {/* Loading Section */}
          <Animated.View
            style={[
              styles.loadingSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.loadingText}>Creating your personalized plan...</Text>
            <View style={styles.loadingBarContainer}>
              <Animated.View
                style={[
                  styles.loadingBarFill,
                  {
                    width: loadingAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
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
  backButton: {
    position: 'absolute',
    top: 50,
    left: 16,
    zIndex: 10,
    padding: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 70,
    paddingBottom: height * 0.05,
  },
  progressSection: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  progressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 4,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
  },
  filledSegment: {
    backgroundColor: '#0071F7',
  },
  progressDivider: {
    width: 8,
    height: 4,
    backgroundColor: 'transparent',
  },
  centerSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  speechBubbleContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  speechBubble: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#0071F7',
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 20,
    marginBottom: 10,
  },
  speechText: {
    fontSize: 18,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
  },
  speechTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderTopWidth: 15,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#0071F7',
  },
  ottoContainer: {
    alignItems: 'center',
  },
  otto: {
    width: 200,
    height: 200,
  },
  loadingSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  loadingText: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  loadingBarContainer: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  loadingBarFill: {
    height: '100%',
    backgroundColor: '#0071F7',
    borderRadius: 4,
  },
  buttonSection: {
    width: '100%',
    alignItems: 'center',
  },
  nextButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
  },
  nextButtonActive: {
    shadowColor: '#0071F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  nextButtonInactive: {
    opacity: 0.6,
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