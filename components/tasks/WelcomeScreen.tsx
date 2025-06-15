import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";
import * as Haptics from "expo-haptics";

const { width, height } = Dimensions.get("window");

interface WelcomeScreenProps {
  onGenerateTasks: () => void;
  buttonScale: Animated.Value;
  fadeAnim?: Animated.Value;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onGenerateTasks,
  buttonScale,
  fadeAnim,
}) => {
  const { user } = useAuth();
  const [displayedText, setDisplayedText] = useState("");
  const [showButton, setShowButton] = useState(false);
  
  // Animation values
  const heartPulse = useRef(new Animated.Value(1)).current;
  const heartGlow = useRef(new Animated.Value(0)).current;
  const greetingFade = useRef(new Animated.Value(0)).current;
  const buttonSlideUp = useRef(new Animated.Value(100)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;
  const backgroundPulse = useRef(new Animated.Value(0)).current;
  const sparkle1 = useRef(new Animated.Value(0)).current;
  const sparkle2 = useRef(new Animated.Value(0)).current;
  const sparkle3 = useRef(new Animated.Value(0)).current;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const getMotivationalMessage = () => {
    const userName = user?.name?.split(' ')[0] || "friend";
    return `Hey, ${userName}, we are so proud of you. We are committed to helping you stay sober. Let's continue with getting today's tasks.`;
  };

  useEffect(() => {
    // Start all animations
    startAnimations();
    
    // Typewriter effect for the motivational message
    const message = getMotivationalMessage();
    let index = 0;
    
    const typeWriter = () => {
      if (index < message.length) {
        setDisplayedText(message.slice(0, index + 1));
        index++;
        
        // Enhanced haptic feedback for each character
        if (index % 2 === 0) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        if (index % 10 === 0) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        
        setTimeout(typeWriter, 45 + Math.random() * 25); // Variable speed
      } else {
        // Final completion vibration
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        
        // Show button after text is complete
        setTimeout(() => {
          setShowButton(true);
          showButtonAnimation();
        }, 800);
      }
    };

    // Start greeting animation first
    setTimeout(() => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      Animated.timing(greetingFade, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();
      
      // Start typewriter after greeting appears
      setTimeout(typeWriter, 500);
    }, 1000);

    return () => {
      // Cleanup
    };
  }, []);

  const startAnimations = () => {
    // Heart pulsing with glow
    const heartAnimation = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(heartPulse, {
            toValue: 1.2,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(heartGlow, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(heartPulse, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(heartGlow, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    // Subtle background animations
    const backgroundAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(backgroundPulse, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(backgroundPulse, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    );

    // Subtle sparkle animations
    const sparkleAnimation1 = Animated.loop(
      Animated.sequence([
        Animated.timing(sparkle1, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(sparkle1, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );

    const sparkleAnimation2 = Animated.loop(
      Animated.sequence([
        Animated.timing(sparkle2, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(sparkle2, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    );

    const sparkleAnimation3 = Animated.loop(
      Animated.sequence([
        Animated.timing(sparkle3, {
          toValue: 1,
          duration: 3500,
          useNativeDriver: true,
        }),
        Animated.timing(sparkle3, {
          toValue: 0,
          duration: 3500,
          useNativeDriver: true,
        }),
      ])
    );

    heartAnimation.start();
    backgroundAnimation.start();
    sparkleAnimation1.start();
    sparkleAnimation2.start();
    sparkleAnimation3.start();
  };

  const showButtonAnimation = () => {
    Animated.parallel([
      Animated.timing(buttonSlideUp, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(buttonOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleGenerateTasks = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onGenerateTasks();
  };

  return (
    <View style={styles.fullScreenContainer}>
      {/* More Blue Animated Background */}
      <LinearGradient
        colors={[
          "#0F172A",
          "#1E3A8A", 
          "#2563EB",
          "#0F172A"
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={styles.backgroundGradient}
      />

      {/* Subtle Background Pulse */}
      <Animated.View
        style={[
          styles.backgroundPulse,
          {
            opacity: backgroundPulse.interpolate({
              inputRange: [0, 1],
              outputRange: [0.02, 0.08],
            }),
          },
        ]}
      />

      {/* Subtle Sparkle Effects */}
      <Animated.View
        style={[
          styles.sparkle1,
          {
            opacity: sparkle1.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, 0.6, 0],
            }),
            transform: [
              {
                scale: sparkle1.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.8, 1, 0.8],
                }),
              },
            ],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.sparkle2,
          {
            opacity: sparkle2.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, 0.4, 0],
            }),
            transform: [
              {
                scale: sparkle2.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.5, 1, 0.5],
                }),
              },
            ],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.sparkle3,
          {
            opacity: sparkle3.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, 0.5, 0],
            }),
            transform: [
              {
                scale: sparkle3.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.6, 1, 0.6],
                }),
              },
            ],
          },
        ]}
      />

      {/* Main Content */}
      <View style={styles.contentContainer}>
        {/* Heart and Greeting Section - Moved to Top */}
        <View style={styles.topSection}>
          {/* Heart Icon */}
          <View style={styles.heartSection}>
            <Animated.View
              style={[
                styles.heartContainer,
                {
                  transform: [{ scale: heartPulse }],
                },
              ]}
            >
              <MaterialCommunityIcons
                name="heart"
                size={85}
                color="#3B82F6"
              />
            </Animated.View>
          </View>

          {/* Clean Greeting */}
          <Animated.View
            style={[
              styles.greetingContainer,
              {
                opacity: greetingFade,
                transform: [
                  {
                    translateY: greetingFade.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.greeting}>{getGreeting()}</Text>
          </Animated.View>
        </View>

        {/* Center Message Section */}
        <View style={styles.centerSection}>
          <View style={styles.messageContainer}>
            <Text style={styles.motivationalMessage}>
              {displayedText}
            </Text>
          </View>
        </View>

        {/* Date - Fixed Position Below Message */}
        <View style={styles.dateSection}>
          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </Text>
          </View>
        </View>
      </View>

      {/* Generate Button - Moved Up */}
      {showButton && (
        <Animated.View
          style={[
            styles.buttonContainer,
            {
              opacity: buttonOpacity,
              transform: [{ translateY: buttonSlideUp }],
            },
          ]}
        >
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity
              style={styles.generateButton}
              onPress={handleGenerateTasks}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#2563EB", "#3B82F6", "#60A5FA"]}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <MaterialCommunityIcons
                  name="auto-fix"
                  size={22}
                  color="#FFFFFF"
                />
                <Text style={styles.buttonText}>Generate Tasks</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: width,
    height: height,
    zIndex: 1000,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 100,
    paddingBottom: 120,
    zIndex: 10,
  },
  topSection: {
    alignItems: 'center',
    marginBottom: 70,
    paddingTop: 30,
  },
  heartSection: {
    marginBottom: 35,
  },
  heartContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  greetingContainer: {
    marginBottom: 0,
  },
  greeting: {
    fontSize: 36,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 1.5,
    marginBottom: 8,
    textShadowColor: "rgba(59, 130, 246, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  centerSection: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 5,
    marginTop: -20,
  },
  messageContainer: {
    justifyContent: 'center',
    marginBottom: 5,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  motivationalMessage: {
    fontSize: 20,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "500",
    lineHeight: 30,
    letterSpacing: 0.6,
  },
  dateSection: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 0,
  },
  dateContainer: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    paddingHorizontal: 32,
    paddingVertical: 18,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.4)',
  },
  dateText: {
    fontSize: 19,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.8,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 100,
    left: 30,
    right: 30,
    alignItems: 'center',
    zIndex: 1000,
  },
  generateButton: {
    width: width - 60,
    height: 60,
    borderRadius: 30,
    zIndex: 1000,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    borderRadius: 30,
    paddingHorizontal: 25,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontFamily: "RethinkSans",
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backgroundPulse: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#3B82F6',
  },
  sparkle1: {
    position: 'absolute',
    top: height * 0.2,
    left: width * 0.1,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#60A5FA',
  },
  sparkle2: {
    position: 'absolute',
    top: height * 0.4,
    right: width * 0.15,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3B82F6',
  },
  sparkle3: {
    position: 'absolute',
    top: height * 0.6,
    left: width * 0.2,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#93C5FD',
  },
});

export default WelcomeScreen;
