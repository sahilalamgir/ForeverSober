import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useSuperwall } from '@/hooks/useSuperwall';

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
   // const inNotesGroup = segments[0] === 'notes';
    //const inLegalGroup = segments[0] === '(legal)';
    
    // Special routes that should be accessible regardless of state
    //const isSpecialRoute = inNotesGroup || inLegalGroup;

    console.log('Navigation check:', { 
      isOnboarded, 
      isSignedIn: !!user,
      hasActiveSubscription,
      isSubscribed,
      inOnboardingGroup, 
      inAuthGroup, 
      inHomeGroup,
      //inNotesGroup,
      //inLegalGroup,
      //isSpecialRoute,
      segments 
    });

    // Allow special routes to proceed without redirection
    //if (isSpecialRoute) {
    //  return;
    //}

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

    // Signed in but not subscribed users should stay on auth screen
    // COMMENTED OUT FOR TESTING - allows access without subscription
    /*
    if (isOnboarded && user && !hasActiveSubscription && !inAuthGroup) {
      console.log('Redirecting to sign-up - signed in but not subscribed');
      router.replace('/(auth)/sign-up');
      return;
    }
    */

    // Only subscribed users can access the main app
    // COMMENTED OUT FOR TESTING - allows access without subscription
    /*
    if (isOnboarded && user && hasActiveSubscription && !inHomeGroup && !inOnboardingGroup && !inAuthGroup) {
      console.log('Redirecting to main app - onboarded, signed in, and subscribed');
      router.replace('/');
      return;
    }
    */

    // MODIFIED FOR TESTING - allow access to main app if signed in (regardless of subscription)
    if (isOnboarded && user && !inHomeGroup && !inOnboardingGroup && !inAuthGroup) {
      console.log('Redirecting to main app - onboarded and signed in (subscription check disabled for testing)');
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
      
      // Call checkSubscription and get the fresh status directly from the return value
      const freshSubscriptionStatus = await checkSubscription();
      
      console.log('[OnboardingContext] Fresh subscription status:', freshSubscriptionStatus);
      console.log('[OnboardingContext] Previous isSubscribed state:', isSubscribed);
      
      // FOR TESTING - always set to true to bypass subscription checks
      setHasActiveSubscription(true);
      return true; // Always return true for testing
      // return freshSubscriptionStatus; // Uncomment this line to re-enable real subscription checks
    } catch (error) {
      console.error('Error checking subscription status:', error);
      // FOR TESTING - set to true even on error
      setHasActiveSubscription(true);
      return true; // Return true even on error for testing
      // setHasActiveSubscription(false); // Uncomment this line to re-enable real subscription checks
      // return false; // Uncomment this line to re-enable real subscription checks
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