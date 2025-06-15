import React, { useEffect, useRef } from "react";
import { View, Animated, Dimensions, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { height, width } = Dimensions.get("window");

// Sparkle particle component
const SparkleParticle = ({ delay = 0, index = 0 }: { delay?: number; index?: number }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const sparkleAnimation = () => {
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0.8,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0,
            duration: 1200,
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 0.3,
            duration: 1200,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => {
        // Reset and restart after random delay
        opacity.setValue(0);
        scale.setValue(0);
        setTimeout(sparkleAnimation, Math.random() * 5000 + 3000);
      });
    };

    // Rotation animation
    Animated.loop(
      Animated.timing(rotateValue, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      })
    ).start();

    sparkleAnimation();
  }, [delay]);

  const rotation = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const sparkleSize = 2 + Math.random() * 3;
  const sparkleLeft = Math.random() * (width - 20);
  const sparkleTop = Math.random() * (height - 100) + 50;

  return (
    <Animated.View
      style={[
        styles.sparkle,
        {
          width: sparkleSize,
          height: sparkleSize,
          left: sparkleLeft,
          top: sparkleTop,
          opacity,
          transform: [{ scale }, { rotate: rotation }],
        },
      ]}
    />
  );
};

// Floating orb component
const FloatingOrb = ({ delay = 0 }: { delay?: number }) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.parallel([
        Animated.loop(
          Animated.sequence([
            Animated.timing(translateY, {
              toValue: -20,
              duration: 4000,
              useNativeDriver: true,
            }),
            Animated.timing(translateY, {
              toValue: 20,
              duration: 4000,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(translateX, {
              toValue: 15,
              duration: 6000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: -15,
              duration: 6000,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(opacity, {
              toValue: 0.4,
              duration: 3000,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0.1,
              duration: 3000,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(scale, {
              toValue: 1,
              duration: 5000,
              useNativeDriver: true,
            }),
            Animated.timing(scale, {
              toValue: 0.7,
              duration: 5000,
              useNativeDriver: true,
            }),
          ])
        ),
      ]).start();
    };

    setTimeout(startAnimation, delay);
  }, [delay]);

  const orbSize = 60 + Math.random() * 40;
  const orbLeft = Math.random() * (width - orbSize);
  const orbTop = Math.random() * (height - 200) + 100;

  return (
    <Animated.View
      style={[
        styles.orb,
        {
          width: orbSize,
          height: orbSize,
          borderRadius: orbSize / 2,
          left: orbLeft,
          top: orbTop,
          opacity,
          transform: [{ translateY }, { translateX }, { scale }],
        },
      ]}
    >
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.3)",
          "rgba(79, 70, 229, 0.2)",
          "rgba(59, 130, 246, 0.1)",
          "transparent",
        ]}
        style={styles.orbGradient}
      />
    </Animated.View>
  );
};

// Rising particle component
const RisingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(animValue, {
            toValue: 1,
            duration: 15000,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(opacity, {
              toValue: 0.6,
              duration: 2000,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0.3,
              duration: 11000,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 2000,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(scale, {
              toValue: 1,
              duration: 3000,
              useNativeDriver: true,
            }),
            Animated.timing(scale, {
              toValue: 0.5,
              duration: 12000,
              useNativeDriver: true,
            }),
          ]),
        ]),
      ]).start(() => {
        // Reset and restart
        animValue.setValue(0);
        opacity.setValue(0);
        scale.setValue(0);
        setTimeout(startAnimation, Math.random() * 3000 + 2000);
      });
    };

    startAnimation();
  }, [delay]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 20, -50],
  });

  const translateX = animValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 80],
  });

  const particleSize = 3 + Math.random() * 4;
  const particleLeft = Math.random() * width;

  return (
    <Animated.View
      style={[
        styles.risingParticle,
        {
          width: particleSize,
          height: particleSize,
          borderRadius: particleSize / 2,
          left: particleLeft,
          opacity,
          transform: [{ translateY }, { translateX }, { scale }],
        },
      ]}
    />
  );
};

export const FloatingParticles: React.FC = () => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Sparkle particles */}
      {Array.from({ length: 12 }).map((_, index) => (
        <SparkleParticle 
          key={`sparkle-${index}`} 
          delay={index * 800} 
          index={index}
        />
      ))}
      
      {/* Floating orbs */}
      {Array.from({ length: 4 }).map((_, index) => (
        <FloatingOrb 
          key={`orb-${index}`} 
          delay={index * 2000} 
        />
      ))}
      
      {/* Rising particles */}
      {Array.from({ length: 8 }).map((_, index) => (
        <RisingParticle 
          key={`rising-${index}`} 
          delay={index * 3000} 
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  sparkle: {
    position: "absolute",
    backgroundColor: "rgba(59, 130, 246, 0.8)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 4,
  },
  orb: {
    position: "absolute",
    overflow: "hidden",
  },
  orbGradient: {
    flex: 1,
    borderRadius: 50,
  },
  risingParticle: {
    position: "absolute",
    backgroundColor: "rgba(59, 130, 246, 0.6)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 3,
    elevation: 3,
  },
});
