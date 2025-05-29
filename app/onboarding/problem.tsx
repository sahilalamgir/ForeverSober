import { StyleSheet, View, TouchableOpacity, Dimensions, Animated, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';

const { height, width } = Dimensions.get('window');

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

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
              duration: 15000 + Math.random() * 8000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 120,
              duration: 15000 + Math.random() * 8000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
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
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -50],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.6, 0.6, 0],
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
        colors={['rgba(59, 130, 246, 0.4)', 'rgba(59, 130, 246, 0.1)']}
        style={styles.particleGradient}
      />
    </Animated.View>
  );
};

export default function ProblemScreen() {
  const router = useRouter();
  const fadeAnims = {
    title: useRef(new Animated.Value(0)).current,
    description: useRef(new Animated.Value(0)).current,
    quote: useRef(new Animated.Value(0)).current,
    points: [
      useRef(new Animated.Value(0)).current,
      useRef(new Animated.Value(0)).current,
      useRef(new Animated.Value(0)).current,
      useRef(new Animated.Value(0)).current,
    ],
    button: useRef(new Animated.Value(0)).current,
  };

  useEffect(() => {
    const animations = [
      Animated.timing(fadeAnims.title, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnims.description, {
        toValue: 1,
        duration: 800,
        delay: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnims.quote, {
        toValue: 1,
        duration: 800,
        delay: 600,
        useNativeDriver: true,
      }),
      ...fadeAnims.points.map((anim, index) =>
        Animated.timing(anim, {
          toValue: 1,
          duration: 800,
          delay: 900 + (index * 200),
          useNativeDriver: true,
        })
      ),
      Animated.spring(fadeAnims.button, {
        toValue: 1,
        delay: 1700,
        friction: 8,
        tension: 50,
        useNativeDriver: true,
      }),
    ];

    Animated.parallel(animations).start();
  }, []);

  const handleNext = () => {
    router.push('/onboarding/solution');
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Black Background with Recovery Gradient */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      <LinearGradient
        colors={[
          'rgba(59, 130, 246, 0.1)',
          'rgba(0, 0, 0, 0.95)',
          'rgba(59, 130, 246, 0.08)',
          'rgba(0, 0, 0, 1)'
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Enhanced floating particles */}
      <View style={StyleSheet.absoluteFill}>
        {Array.from({ length: 5 }).map((_, index) => (
          <FloatingParticle key={index} delay={index * 2500} />
        ))}
      </View>

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Animated.View 
              style={[
                { opacity: fadeAnims.title },
                {
                  transform: [{
                    scale: fadeAnims.title.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.9, 1],
                      extrapolate: 'clamp'
                    })
                  }]
                }
              ]}
            >
              <ThemedText style={styles.title}>
                The Struggle is Real
              </ThemedText>
            </Animated.View>
            <Animated.View 
              style={[
                { opacity: fadeAnims.description },
                {
                  transform: [{
                    translateY: fadeAnims.description.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                      extrapolate: 'clamp'
                    })
                  }]
                }
              ]}
            >
              <ThemedText style={styles.description}>
                Breaking free from alcohol feels impossible when you're stuck in cycles of shame, failed attempts, and isolation. Traditional approaches often miss what you really need.
              </ThemedText>
            </Animated.View>
          </View>

          <Animated.View 
            style={[
              styles.quoteCard, 
              { 
                opacity: fadeAnims.quote,
                transform: [{
                  scale: fadeAnims.quote.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.95, 1],
                    extrapolate: 'clamp'
                  })
                }]
              }
            ]}
          >
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="emoticon-sad" size={28} color="#3B82F6" />
            </View>
            <ThemedText style={styles.quoteText}>
              "I want to quit drinking, but I keep failing. I feel alone and don't know where to turn for real help."
            </ThemedText>
          </Animated.View>

          <View style={styles.points}>
            {[
              "Generic recovery programs don't address your unique triggers and patterns",
              "Shame and stigma prevent you from seeking the support you desperately need",
              "Without personalized guidance, you're left guessing what strategies will work",
              "Isolation makes every day feel like an uphill battle you're fighting alone"
            ].map((text, index) => (
              <Animated.View 
                key={index} 
                style={[
                  styles.point, 
                  { 
                    opacity: fadeAnims.points[index],
                    transform: [{
                      translateX: fadeAnims.points[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [-30, 0],
                        extrapolate: 'clamp'
                      })
                    }]
                  }
                ]}
              >
                <View style={styles.crossContainer}>
                  <MaterialCommunityIcons name="close-circle" size={24} color="#EF4444" />
                </View>
                <ThemedText style={styles.pointText}>{text}</ThemedText>
              </Animated.View>
            ))}
          </View>
        </View>

        <AnimatedTouchableOpacity
          style={[
            styles.button,
            {
              opacity: fadeAnims.button,
              transform: [{
                translateY: fadeAnims.button.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0],
                  extrapolate: 'clamp'
                })
              }, {
                scale: fadeAnims.button.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.9, 1],
                  extrapolate: 'clamp'
                })
              }]
            }
          ]}
          onPress={handleNext}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#3B82F6', '#2563EB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <ThemedText style={styles.buttonText}>
              There's a Better Way
            </ThemedText>
            <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
          </LinearGradient>
        </AnimatedTouchableOpacity>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: height * 0.03,
  },
  content: {
    flex: 1,
    gap: 28,
    paddingBottom: 100,
  },
  particle: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 1.5,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 1.5,
  },
  header: {
    gap: 20,
    paddingTop: height * 0.02,
  },
  title: {
    fontSize: 36,
    fontFamily: 'Geologica',
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
    lineHeight: 42,
    textAlign: 'center',
  },
  description: {
    fontSize: 17,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    lineHeight: 26,
    letterSpacing: 0.2,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  quoteCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 24,
    borderRadius: 24,
    flexDirection: 'row',
    gap: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  quoteText: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'RethinkSans',
    color: '#FFFFFF',
    fontStyle: 'italic',
    lineHeight: 24,
    letterSpacing: 0.2,
    fontWeight: '500',
  },
  points: {
    gap: 16,
  },
  point: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
  },
  crossContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    marginTop: 2,
  },
  pointText: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    lineHeight: 22,
    letterSpacing: 0.2,
    fontWeight: '500',
  },
  button: {
    position: 'absolute',
    bottom: height * 0.05,
    left: 28,
    right: 28,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 32,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Geologica',
    fontWeight: 'bold',
    letterSpacing: 0.4,
  },
}); 