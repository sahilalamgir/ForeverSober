import React, { useRef, useEffect } from "react";
import { Animated, Dimensions, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { height, width } = Dimensions.get("window");

interface FloatingParticleProps {
  delay?: number;
  type?: "small" | "medium" | "large" | "star" | "circle";
  color?: "blue" | "purple" | "green" | "gold";
}

const particleColors = {
  blue: ["rgba(59, 130, 246, 0.8)", "rgba(59, 130, 246, 0.2)"],
  purple: ["rgba(139, 92, 246, 0.8)", "rgba(139, 92, 246, 0.2)"],
  green: ["rgba(16, 185, 129, 0.8)", "rgba(16, 185, 129, 0.2)"],
  gold: ["rgba(245, 158, 11, 0.8)", "rgba(245, 158, 11, 0.2)"],
};

const particleSizes = {
  small: { width: 3, height: 3, borderRadius: 1.5 },
  medium: { width: 6, height: 6, borderRadius: 3 },
  large: { width: 10, height: 10, borderRadius: 5 },
  star: { width: 8, height: 8, borderRadius: 4 },
  circle: { width: 12, height: 12, borderRadius: 6 },
};

const FloatingParticle: React.FC<FloatingParticleProps> = ({
  delay = 0,
  type = "small",
  color = "blue",
}) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;
  const rotation = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const startAnimation = () => {
      // Main floating animation
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 15000 + Math.random() * 15000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 120,
              duration: 15000 + Math.random() * 15000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 0.8 + Math.random() * 0.4,
                duration: 3000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 3000,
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

      // Rotation animation for star and circle types
      if (type === "star" || type === "circle") {
        Animated.loop(
          Animated.timing(rotation, {
            toValue: 1,
            duration: 8000 + Math.random() * 4000,
            useNativeDriver: true,
          })
        ).start();
      }

      // Pulse animation for larger particles
      if (type === "large" || type === "circle") {
        Animated.loop(
          Animated.sequence([
            Animated.timing(pulse, {
              toValue: 1.3,
              duration: 2000 + Math.random() * 1000,
              useNativeDriver: true,
            }),
            Animated.timing(pulse, {
              toValue: 1,
              duration: 2000 + Math.random() * 1000,
              useNativeDriver: true,
            }),
          ])
        ).start();
      }
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [delay, type]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -50],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.15, 0.85, 1],
    outputRange: [0, 0.6, 0.6, 0],
  });

  const rotateZ = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const particleSize = particleSizes[type];

  return (
    <Animated.View
      style={[
        styles.particle,
        particleSize,
        {
          transform: [
            { translateY },
            { translateX },
            { scale: Animated.multiply(scale, pulse) },
            { rotate: rotateZ },
          ],
          opacity,
          left: Math.random() * (width - particleSize.width),
          top: Math.random() * 100,
        },
      ]}
    >
      <LinearGradient
        colors={particleColors[color] as [string, string]}
        style={[styles.particleGradient, particleSize]}
      />
      {type === "star" && (
        <Animated.View
          style={[
            styles.starGlow,
            { opacity: Animated.multiply(opacity, pulse) },
          ]}
        />
      )}
    </Animated.View>
  );
};

interface FloatingParticlesProps {
  count?: number;
}

const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 12,
}) => {
  const particleTypes: Array<FloatingParticleProps["type"]> = [
    "small",
    "medium",
    "large",
    "star",
    "circle",
  ];
  const particleColors: Array<FloatingParticleProps["color"]> = [
    "blue",
    "purple",
    "green",
    "gold",
  ];

  return (
    <>
      {Array.from({ length: count }, (_, index) => {
        const type = particleTypes[index % particleTypes.length];
        const color = particleColors[index % particleColors.length];
        return (
          <FloatingParticle
            key={index}
            delay={index * 1500 + Math.random() * 2000}
            type={type}
            color={color}
          />
        );
      })}

      {/* Additional background shimmer effects */}
      {Array.from({ length: 3 }, (_, index) => (
        <ShimmerEffect key={`shimmer-${index}`} delay={index * 8000} />
      ))}
    </>
  );
};

// New shimmer effect component
const ShimmerEffect: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startShimmer = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerAnim, {
            toValue: 1,
            duration: 4000,
            useNativeDriver: true,
          }),
          Animated.timing(shimmerAnim, {
            toValue: 0,
            duration: 4000,
            useNativeDriver: true,
          }),
          Animated.delay(8000),
        ])
      ).start();
    };

    const timer = setTimeout(startShimmer, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const translateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width * 2],
  });

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 0.3, 0.7, 1],
    outputRange: [0, 0.1, 0.1, 0],
  });

  return (
    <Animated.View
      style={[
        styles.shimmer,
        {
          transform: [{ translateX }, { skewX: "15deg" }],
          opacity,
        },
      ]}
    >
      <LinearGradient
        colors={[
          "transparent",
          "rgba(255, 255, 255, 0.1)",
          "rgba(255, 255, 255, 0.2)",
          "rgba(255, 255, 255, 0.1)",
          "transparent",
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.shimmerGradient}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  particle: {
    position: "absolute",
    zIndex: 1,
  },
  particleGradient: {
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 3,
  },
  starGlow: {
    position: "absolute",
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    backgroundColor: "rgba(245, 158, 11, 0.3)",
    borderRadius: 8,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 5,
  },
  shimmer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width * 0.3,
    height: height,
    zIndex: 0,
  },
  shimmerGradient: {
    flex: 1,
  },
});

export default FloatingParticles;
