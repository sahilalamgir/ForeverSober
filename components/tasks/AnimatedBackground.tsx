import React, { useRef, useEffect } from "react";
import { Animated, Dimensions, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { height, width } = Dimensions.get("window");

const AnimatedBackground: React.FC = () => {
  const gradientAnim1 = useRef(new Animated.Value(0)).current;
  const gradientAnim2 = useRef(new Animated.Value(0)).current;
  const gradientAnim3 = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // First gradient animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(gradientAnim1, {
          toValue: 1,
          duration: 8000,
          useNativeDriver: true,
        }),
        Animated.timing(gradientAnim1, {
          toValue: 0,
          duration: 8000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Second gradient animation with offset
    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(gradientAnim2, {
            toValue: 1,
            duration: 12000,
            useNativeDriver: true,
          }),
          Animated.timing(gradientAnim2, {
            toValue: 0,
            duration: 12000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }, 4000);

    // Third gradient animation with different timing
    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(gradientAnim3, {
            toValue: 1,
            duration: 15000,
            useNativeDriver: true,
          }),
          Animated.timing(gradientAnim3, {
            toValue: 0,
            duration: 15000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }, 8000);

    // Overall pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 6000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 6000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Animated translations for gradient layers
  const translateX1 = gradientAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [-width * 0.3, width * 0.3],
  });

  const translateY1 = gradientAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [-height * 0.1, height * 0.1],
  });

  const translateX2 = gradientAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [width * 0.2, -width * 0.2],
  });

  const translateY2 = gradientAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [height * 0.1, -height * 0.1],
  });

  const translateX3 = gradientAnim3.interpolate({
    inputRange: [0, 1],
    outputRange: [-width * 0.1, width * 0.1],
  });

  const opacity1 = gradientAnim1.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.1, 0.3, 0.1],
  });

  const opacity2 = gradientAnim2.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.05, 0.25, 0.05],
  });

  const opacity3 = gradientAnim3.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.08, 0.2, 0.08],
  });

  return (
    <>
      {/* First animated gradient layer */}
      <Animated.View
        style={[
          styles.gradientLayer,
          {
            transform: [
              { translateX: translateX1 },
              { translateY: translateY1 },
              { scale: pulseAnim },
            ],
            opacity: opacity1,
          },
        ]}
      >
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.4)",
            "rgba(139, 92, 246, 0.3)",
            "rgba(59, 130, 246, 0.2)",
            "transparent",
          ]}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </Animated.View>

      {/* Second animated gradient layer */}
      <Animated.View
        style={[
          styles.gradientLayer,
          styles.gradientLayer2,
          {
            transform: [
              { translateX: translateX2 },
              { translateY: translateY2 },
              { scale: Animated.multiply(pulseAnim, 0.8) },
            ],
            opacity: opacity2,
          },
        ]}
      >
        <LinearGradient
          colors={[
            "transparent",
            "rgba(16, 185, 129, 0.3)",
            "rgba(245, 158, 11, 0.25)",
            "rgba(16, 185, 129, 0.15)",
            "transparent",
          ]}
          style={styles.gradient}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
      </Animated.View>

      {/* Third animated gradient layer */}
      <Animated.View
        style={[
          styles.gradientLayer,
          styles.gradientLayer3,
          {
            transform: [
              { translateX: translateX3 },
              { scale: Animated.multiply(pulseAnim, 1.1) },
            ],
            opacity: opacity3,
          },
        ]}
      >
        <LinearGradient
          colors={[
            "rgba(139, 92, 246, 0.2)",
            "transparent",
            "rgba(245, 158, 11, 0.2)",
            "transparent",
            "rgba(59, 130, 246, 0.15)",
          ]}
          style={styles.gradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  gradientLayer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width * 1.5,
    height: height * 1.2,
    zIndex: 0,
  },
  gradientLayer2: {
    width: width * 1.3,
    height: height * 1.4,
    top: -height * 0.1,
    left: -width * 0.1,
  },
  gradientLayer3: {
    width: width * 1.6,
    height: height * 1.1,
    top: height * 0.2,
    left: -width * 0.2,
  },
  gradient: {
    flex: 1,
  },
});

export default AnimatedBackground; 