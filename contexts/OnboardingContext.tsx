import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useSuperwall } from '@/hooks/useSuperwall';

// Testing configuration
const TEST_USER_EMAIL = 'unreachableslabs.testuser@gmail.com';

type OnboardingContextType = {
  isOnboarded: boolean;
  setIsOnboarded: (value: boolean) => void;
  hasActiveSubscription: boolean;
  checkSubscriptionStatus: () => Promise<boolean>;
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

const STORAGE_KEY = 'hasCompletedOnboarding';

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);
  const [hasActiveSubscription, setHasActiveSubscription] = useState<boolean>(false);
  const segments = useSegments();
  const router = useRouter();
  const { user } = useAuth();
  const { isSubscribed, checkSubscription } = useSuperwall();

  useEffect(() => {
    checkOnboardingStatus();
    checkSubscriptionStatus();
  }, []);

  useEffect(() => {
    if (isOnboarded === null) return;

    const inOnboardingGroup = segments[0] === 'onboarding';
    const inAuthGroup = segments[0] === '(auth)';
    const inHomeGroup = segments[0] === '(tabs)';
    
    // Special routes that should be accessible regardless of state
    const inLegalGroup = segments[0] === '(legal)';
    const isSpecialRoute = inLegalGroup;

    // Check if current user is the test user
    const isTestUser = user?.email === TEST_USER_EMAIL;
    const effectiveSubscriptionStatus = isTestUser || hasActiveSubscription;

    console.log('Navigation check:', { 
      isOnboarded, 
      isSignedIn: !!user,
      hasActiveSubscription,
      isSubscribed,
      isTestUser,
      effectiveSubscriptionStatus,
      inOnboardingGroup, 
      inAuthGroup, 
      inHomeGroup,
      inLegalGroup,
      isSpecialRoute,
      segments 
    });

    // Allow special routes to proceed without redirection
    if (isSpecialRoute) {
      return;
    }

    // Not onboarded users should always be in onboarding
    if (!isOnboarded && !inOnboardingGroup) {
      console.log('Redirecting to onboarding - not onboarded');
      router.replace('/onboarding');
      return;
    }

    // Onboarded but not signed in users should be in auth
    if (isOnboarded && !user && !inAuthGroup) {
      console.log('Redirecting to sign-up - not signed in');
      router.replace('/(auth)/sign-up');
      return;
    }

    // Signed in users who haven't completed the paywall flow should go to final onboarding
    // Exception: test user can bypass this requirement
    if (isOnboarded && user && !effectiveSubscriptionStatus && !inAuthGroup && segments[0] !== 'onboarding') {
      console.log('Redirecting to final onboarding - signed in but not subscribed (or test user)');
      router.replace('/onboarding/final');
      return;
    }

    // Only subscribed users (or test user) can access the main app
    if (isOnboarded && user && effectiveSubscriptionStatus && !inHomeGroup && !inOnboardingGroup && !inAuthGroup) {
      console.log('Redirecting to main app - onboarded, signed in, and subscribed (or test user)');
      router.replace('/');
      return;
    }
  }, [isOnboarded, user, hasActiveSubscription, isSubscribed, segments]);

  const checkOnboardingStatus = async () => {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEY);
      setIsOnboarded(value === 'true');
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setIsOnboarded(false);
    }
  };

  const checkSubscriptionStatus = async () => {
    try {
      console.log('[OnboardingContext] Checking subscription status...');
      
      // Check if current user is the test user
      const isTestUser = user?.email === TEST_USER_EMAIL;
      
      if (isTestUser) {
        console.log('[OnboardingContext] Test user detected, treating as subscribed');
        setHasActiveSubscription(true);
        return true;
      }
      
      // Call checkSubscription and get the fresh status directly from the return value
      const freshSubscriptionStatus = await checkSubscription();
      
      console.log('[OnboardingContext] Fresh subscription status:', freshSubscriptionStatus);
      console.log('[OnboardingContext] Previous isSubscribed state:', isSubscribed);
      
      setHasActiveSubscription(freshSubscriptionStatus);
      return freshSubscriptionStatus;
    } catch (error) {
      console.error('Error checking subscription status:', error);
      setHasActiveSubscription(false);
      return false;
    }
  };

  const handleSetIsOnboarded = async (value: boolean) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, String(value));
      setIsOnboarded(value);
    } catch (error) {
      console.error('Error setting onboarding status:', error);
    }
  };

  return (
    <OnboardingContext.Provider
      value={{
        isOnboarded: isOnboarded ?? false,
        setIsOnboarded: handleSetIsOnboarded,
        hasActiveSubscription,
        checkSubscriptionStatus,
      }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
} 