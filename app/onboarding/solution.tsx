import { StyleSheet, View, TouchableOpacity, Dimensions, Animated } from 'react-native';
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
              duration: 14000 + Math.random() * 7000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 100,
              duration: 14000 + Math.random() * 7000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 2800,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 2800,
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
    outputRange: [height + 40, -40],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.7, 0.7, 0],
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
        colors={['rgba(59, 130, 246, 0.5)', 'rgba(59, 130, 246, 0.2)']}
        style={styles.particleGradient}
      />
    </Animated.View>
  );
};

export default function SolutionScreen() {
  const router = useRouter();
  const fadeAnims = {
    icon: useRef(new Animated.Value(0)).current,
    title: useRef(new Animated.Value(0)).current,
    description: useRef(new Animated.Value(0)).current,
    benefits: [
      useRef(new Animated.Value(0)).current,
      useRef(new Animated.Value(0)).current,
      useRef(new Animated.Value(0)).current,
      useRef(new Animated.Value(0)).current,
    ],
    button: useRef(new Animated.Value(0)).current,
  };

  useEffect(() => {
    const animations = [
      Animated.timing(fadeAnims.icon, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnims.title, {
        toValue: 1,
        duration: 800,
        delay: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnims.description, {
        toValue: 1,
        duration: 800,
        delay: 600,
        useNativeDriver: true,
      }),
      ...fadeAnims.benefits.map((anim, index) =>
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
    router.push('/onboarding/features');
  };

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Black Background with Recovery Gradient */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      <LinearGradient
        colors={[
          'rgba(59, 130, 246, 0.12)',
          'rgba(0, 0, 0, 0.95)',
          'rgba(59, 130, 246, 0.08)',
          'rgba(0, 0, 0, 1)'
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Enhanced floating particles */}
      <View style={StyleSheet.absoluteFill}>
        {Array.from({ length: 6 }).map((_, index) => (
          <FloatingParticle key={index} delay={index * 2200} />
        ))}
      </View>

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Animated.View 
              style={[
                styles.iconContainer, 
                { 
                  opacity: fadeAnims.icon,
                  transform: [{
                    scale: fadeAnims.icon.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.8, 1],
                      extrapolate: 'clamp'
                    })
                  }, {
                    rotate: fadeAnims.icon.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '360deg'],
                      extrapolate: 'clamp'
                    })
                  }]
                }
              ]}
            >
              <LinearGradient
                colors={['rgba(59, 130, 246, 0.2)', 'rgba(59, 130, 246, 0.1)']}
                style={styles.iconGradient}
              >
                <MaterialCommunityIcons name="heart-pulse" size={48} color="#3B82F6" />
              </LinearGradient>
            </Animated.View>
            <Animated.View 
              style={[
                styles.titleContainer,
                {
                  opacity: fadeAnims.title,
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
                Your Path to{'\n'}Freedom
              </ThemedText>
            </Animated.View>
          </View>

          <Animated.View 
            style={[
              styles.mainFeature,
              {
                opacity: fadeAnims.description,
                transform: [{
                  scale: fadeAnims.description.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.95, 1],
                    extrapolate: 'clamp'
                  })
                }]
              }
            ]}
          >
            <ThemedText style={styles.mainDescription}>
              SOBR provides personalized, evidence-based support to help you break free from alcohol. Our AI-powered approach adapts to your unique journey, triggers, and goals.
            </ThemedText>
          </Animated.View>

          <View style={styles.benefits}>
            {[
              "Personalized recovery plans tailored to your specific triggers and patterns",
              "24/7 support system with AI coaching and community connection",
              "Evidence-based strategies that actually work for lasting sobriety",
              "Track your progress and celebrate every milestone on your journey"
            ].map((text, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.benefit,
                  {
                    opacity: fadeAnims.benefits[index],
                    transform: [{
                      translateX: fadeAnims.benefits[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [30, 0],
                        extrapolate: 'clamp'
                      })
                    }, {
                      scale: fadeAnims.benefits[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.95, 1],
                        extrapolate: 'clamp'
                      })
                    }]
                  }
                ]}
              >
                <View style={styles.checkContainer}>
                  <MaterialCommunityIcons name="check-circle" size={28} color="#10B981" />
                </View>
                <ThemedText style={styles.benefitText}>{text}</ThemedText>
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
                  outputRange: [40, 0],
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
            colors={['#10B981', '#059669']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <ThemedText style={styles.buttonText}>
              Start My Journey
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
    gap: 32,
    paddingBottom: 100,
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
    alignItems: 'center',
    gap: 24,
    paddingTop: height * 0.02,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 12,
  },
  iconGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontFamily: 'Geologica',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.5,
    lineHeight: 42,
  },
  mainFeature: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  mainDescription: {
    fontSize: 17,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    textAlign: 'center',
    lineHeight: 26,
    letterSpacing: 0.2,
    fontWeight: '500',
  },
  benefits: {
    gap: 18,
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
  },
  checkContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    marginTop: 2,
  },
  benefitText: {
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
    shadowColor: '#10B981',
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