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
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

const STORAGE_KEY = 'hasCompletedOnboarding';

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);
  const segments = useSegments();
  const router = useRouter();
  const { user } = useAuth();
  const { isSubscribed } = useSuperwall();

  console.log('[OnboardingContext] 🔍 Rendering with state:')
  console.log('[OnboardingContext] 📚 isOnboarded:', isOnboarded)
  console.log('[OnboardingContext] 👤 user:', user?.email || 'null')
  console.log('[OnboardingContext] 💳 isSubscribed (from Superwall):', isSubscribed)
  console.log('[OnboardingContext] 🛣️ segments:', segments)

  useEffect(() => {
    console.log('[OnboardingContext] 🚀 Initial setup - checking onboarding status')
    checkOnboardingStatus();
  }, []);

  useEffect(() => {
    console.log('[OnboardingContext] 🔄 Navigation effect triggered')
    console.log('[OnboardingContext] 📊 Current state:')
    console.log('[OnboardingContext] 📚 isOnboarded:', isOnboarded)
    console.log('[OnboardingContext] 👤 user:', user?.email || 'null')
    console.log('[OnboardingContext] 💳 isSubscribed (from Superwall):', isSubscribed)
    console.log('[OnboardingContext] 🛣️ segments:', segments)
    
    if (isOnboarded === null) {
      console.log('[OnboardingContext] ⏳ Waiting for onboarding status to load')
      return;
    }

    const inOnboardingGroup = segments[0] === 'onboarding';
    const inAuthGroup = segments[0] === '(auth)';
    const inHomeGroup = segments[0] === '(tabs)';
    
    // Special routes that should be accessible regardless of state
    const inLegalGroup = segments[0] === '(legal)';
    const isSpecialRoute = inLegalGroup;

    // Check if current user is the test user
    const isTestUser = user?.email === TEST_USER_EMAIL;
    // SINGLE SOURCE OF TRUTH: Only use Superwall's subscription status
    const effectiveSubscriptionStatus = isTestUser || isSubscribed;

    console.log('[OnboardingContext] 🎯 Navigation decision factors:')
    console.log('[OnboardingContext] 📚 isOnboarded:', isOnboarded)
    console.log('[OnboardingContext] 🔐 isSignedIn:', !!user)
    console.log('[OnboardingContext] 💳 isSubscribed (Superwall):', isSubscribed)
    console.log('[OnboardingContext] 🧪 isTestUser:', isTestUser)
    console.log('[OnboardingContext] ✅ effectiveSubscriptionStatus:', effectiveSubscriptionStatus)
    console.log('[OnboardingContext] 🏠 inOnboardingGroup:', inOnboardingGroup)
    console.log('[OnboardingContext] 🔐 inAuthGroup:', inAuthGroup)
    console.log('[OnboardingContext] 🏡 inHomeGroup:', inHomeGroup)
    console.log('[OnboardingContext] 📄 inLegalGroup:', inLegalGroup)
    console.log('[OnboardingContext] ⭐ isSpecialRoute:', isSpecialRoute)

    // Allow special routes to proceed without redirection
    if (isSpecialRoute) {
      console.log('[OnboardingContext] 📄 Special route detected - allowing access')
      return;
    }

    // Not onboarded users should always be in onboarding
    if (!isOnboarded && !inOnboardingGroup) {
      console.log('[OnboardingContext] 🚀 REDIRECTING to /onboarding - user not onboarded');
      router.replace('/onboarding');
      return;
    }

    // Onboarded but not signed in users should be in auth
    if (isOnboarded && !user && !inAuthGroup) {
      console.log('[OnboardingContext] 🔐 REDIRECTING to /(auth)/sign-up - onboarded but not signed in');
      router.replace('/(auth)/sign-up');
      return;
    }

    // REMOVED: Subscription-based redirect logic completely
    // The final onboarding page will handle subscription flow and redirect appropriately
    
    // Don't override navigation if user is already on the final onboarding page
    if (segments[0] === 'onboarding' && segments[1] === 'final') {
      console.log('[OnboardingContext] 🎯 User is on final onboarding page - letting final page handle navigation');
      return;
    }

    // Only subscribed users (or test user) can access the main app
    if (isOnboarded && user && effectiveSubscriptionStatus && !inHomeGroup) {
      console.log('[OnboardingContext] 🏠 REDIRECTING to / - fully authenticated and subscribed');
      router.replace('/');
      return;
    }

    // If user is onboarded and authenticated but NOT subscribed, redirect to final page
    if (isOnboarded && user && !effectiveSubscriptionStatus && inHomeGroup) {
      console.log('[OnboardingContext] 💳 REDIRECTING to /onboarding/final - user needs subscription');
      router.replace('/onboarding/final');
      return;
    }

    console.log('[OnboardingContext] ✋ No navigation action taken - staying on current route');
  }, [isOnboarded, user, isSubscribed, segments]);

  const checkOnboardingStatus = async () => {
    console.log('[OnboardingContext] 📚 Checking onboarding status from AsyncStorage')
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEY);
      console.log('[OnboardingContext] 📚 Raw onboarding value from storage:', value)
      const onboardedStatus = value === 'true';
      console.log('[OnboardingContext] 📚 Parsed onboarding status:', onboardedStatus)
      setIsOnboarded(onboardedStatus);
    } catch (error) {
      console.error('[OnboardingContext] ❌ Error checking onboarding status:', error);
      setIsOnboarded(false);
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