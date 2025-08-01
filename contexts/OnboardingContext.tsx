import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useSuperwall } from '@/hooks/useSuperwall';

// Apple reviewer test account (same as in useSuperwall)
const REVIEWER_EMAIL = 'unreachableslabs.testuser@gmail.com';

type OnboardingContextType = {
  isOnboarded: boolean;
  setIsOnboarded: (value: boolean) => void;
  hasActiveSubscription: boolean;
  checkSubscriptionStatus: () => Promise<boolean>;
  requiresSubscription: boolean;
  isNavigationReady: boolean;
  isCheckingSubscription: boolean;
  setHasActiveSubscriptionDirectly: (value: boolean) => void;
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

const STORAGE_KEY = 'hasCompletedOnboarding';

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);
  const [hasActiveSubscription, setHasActiveSubscription] = useState<boolean>(false);
  const [isNavigationReady, setIsNavigationReady] = useState<boolean>(false);
  const [isCheckingSubscription, setIsCheckingSubscription] = useState<boolean>(true);
  const segments = useSegments();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { isSubscribed, checkSubscription, isLoading: subscriptionLoading } = useSuperwall();

  // Check if current user is the Apple reviewer account
  const isReviewerAccount = (): boolean => {
    return user?.email === REVIEWER_EMAIL;
  };

  // Initialize onboarding and subscription status
  useEffect(() => {
    const initialize = async () => {
      await checkOnboardingStatus();
      
      // Only check subscription if user is logged in
      if (user) {
        await checkSubscriptionStatus();
      } else {
        setIsCheckingSubscription(false);
      }
      
      setIsNavigationReady(true);
    };
    
    initialize();
  }, [user]);

  // Update subscription status when isSubscribed changes
  useEffect(() => {
    setHasActiveSubscription(isSubscribed);
    
    if (__DEV__) {
      console.log('📋 Subscription status updated:', {
        isSubscribed,
        hasActiveSubscription: isSubscribed
      });
    }
  }, [isSubscribed]);




  // Handle navigation logic
  useEffect(() => {
    // Don't navigate until we have all the necessary data
    if (authLoading || isOnboarded === null || !isNavigationReady || isCheckingSubscription) {
      return;
    }


    const inOnboardingGroup = segments[0] === 'onboarding';
    const inAuthGroup = segments[0] === '(auth)';
    const inHomeGroup = segments[0] === '(tabs)';
    const inLegalGroup = segments[0] === '(legal)';
    
    // Special routes that should be accessible regardless of state
    const isSpecialRoute = inLegalGroup;

    // Check if user is reviewer account
    const isReviewer = isReviewerAccount();

    if (__DEV__) {
      console.log('🧭 Navigation check:', {
        isOnboarded, 
        isSignedIn: !!user,
        hasActiveSubscription,
        isSubscribed,
        isReviewer,
        authLoading,
        isNavigationReady,
        isCheckingSubscription,
        currentSegments: segments,
        inOnboardingGroup, 
        inAuthGroup, 
        inHomeGroup,
        isSpecialRoute
      });
    }

    // Allow special routes to proceed without redirection
    if (isSpecialRoute) {
      return;
    }

    // Navigation priority (in order):
    // 1. If user is not signed in and hasn't completed onboarding -> onboarding
    // 2. If user is not signed in but completed onboarding -> auth
    // 3. If user is signed in and (subscribed OR reviewer) -> main app
    // 4. If user is signed in but not subscribed and not reviewer -> paywall

    if (!user) {
      // User not signed in
      if (!isOnboarded) {
        // Haven't completed onboarding -> go to onboarding
        if (!inOnboardingGroup) {
          if (__DEV__) {
            console.log('🔐 Redirecting to onboarding - user needs to complete initial onboarding');
          }
          router.replace('/onboarding');
        }
      } else {
        // Completed onboarding -> go to auth
        if (!inAuthGroup) {
          if (__DEV__) {
            console.log('📋 Redirecting to auth - user completed onboarding, needs to sign in');
          }
          router.replace('/(auth)/sign-up');
        }
      }
    } else {
      // User is signed in
      if (hasActiveSubscription || isReviewer) {
        // User has subscription or is reviewer -> main app
        if (!inHomeGroup) {
          if (__DEV__) {
            console.log('✅ Redirecting to main app - user has active subscription or is reviewer');
          }
          router.replace('/(tabs)');
        }
      } else {
        // User signed in but no subscription and not reviewer -> paywall
        if (!inOnboardingGroup) {
          if (__DEV__) {
            console.log('💳 Redirecting to paywall - user needs subscription');
          }
          router.replace('/onboarding/final');
        }
      }
    }
  }, [isOnboarded, user, authLoading, isNavigationReady, segments, router, hasActiveSubscription, isCheckingSubscription]);

  const checkOnboardingStatus = async () => {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEY);
      const onboardingStatus = value === 'true';
      setIsOnboarded(onboardingStatus);
      
      if (__DEV__) {
        console.log('📋 Onboarding1 status loaded:', onboardingStatus);
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setIsOnboarded(false);
    }
  };



  const checkSubscriptionStatus = async () => {
    if (__DEV__) {
      console.log('[OnboardingContext] Checking subscription status...');
    }
    
    setIsCheckingSubscription(true);
    
    try {
      const freshSubscriptionStatus = await checkSubscription();
      if (__DEV__) {
        console.log('[OnboardingContext] Fresh subscription status:', freshSubscriptionStatus);
      }
      
      // Use the direct return value from checkSubscription
      setHasActiveSubscription(freshSubscriptionStatus);
      
      if (__DEV__) {
        console.log('[OnboardingContext] Setting hasActiveSubscription directly:', {
          freshSubscriptionStatus
        });
      }
      
      return freshSubscriptionStatus;
    } catch (error) {
      console.error('Error checking subscription status:', error);
      setHasActiveSubscription(false);
      return false;
    } finally {
      setIsCheckingSubscription(false);
    }
  };

  const handleSetIsOnboarded = async (value: boolean) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, String(value));
      setIsOnboarded(value);
      
      if (__DEV__) {
        console.log('📋 Onboarding status updated:', value);
      }
    } catch (error) {
      console.error('Error setting onboarding status:', error);
    }
  };


  const setHasActiveSubscriptionDirectly = (value: boolean) => {
    if (__DEV__) {
      console.log('⚡ Direct hasActiveSubscription update:', value);
    }
    setHasActiveSubscription(value);
  };

  return (
    <OnboardingContext.Provider
      value={{
        isOnboarded: isOnboarded ?? false,
        setIsOnboarded: handleSetIsOnboarded,
        hasActiveSubscription,
        checkSubscriptionStatus,
        requiresSubscription: !hasActiveSubscription,
        isNavigationReady,
        isCheckingSubscription,
        setHasActiveSubscriptionDirectly,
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