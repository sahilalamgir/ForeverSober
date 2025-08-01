import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { SubscriptionStatus } from '@superwall/react-native-superwall';
import { superwallService } from '@/services/superwall';
import { useAuth } from '@/contexts/AuthContext';

// Testing configuration
const TEST_USER_EMAIL = 'unreachableslabs.testuser@gmail.com';

export function useSuperwall() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [paywallResult, setPaywallResult] = useState<'purchased' | 'dismissed' | 'restored' | null>(null);
  const { user } = useAuth();

  // Check if current user is the test user
  const isTestUser = user?.email === TEST_USER_EMAIL;


  useEffect(() => {
    if (Platform.OS === 'web') {
      setIsLoading(false);
      return;
    }

    superwallService.initialize();
    
    // Identify user with Superwall if authenticated
    if (user?.id) {
      superwallService.identifyUser(user.id);
    }
    
    checkSubscription();
  }, [user?.id]);

  const checkSubscription = async (): Promise<boolean> => {
    try {
      // For test user, always return true (subscribed)
      if (isTestUser) {
        console.log('[Superwall] Test user detected, bypassing subscription check');
        setIsSubscribed(true);
        return true;
      }

      const status = await superwallService.getSubscriptionStatus();
      const isActive = status === SubscriptionStatus.ACTIVE;
      
      setIsSubscribed(isActive);
      return isActive;
    } catch (error) {
      console.error('[Superwall] Hook subscription check failed:', error);
      setIsSubscribed(false);
      return false;
    } finally {
      setIsLoading(false);
    }
  };


  const showPaywall = async (triggerId: string): Promise<'purchased' | 'dismissed' | 'restored'> => {
    if (isLoading || Platform.OS === 'web') return 'dismissed';
    
    // For test user, simulate dismissing paywall but still allow access
    if (isTestUser) {
      console.log('[Superwall] Test user detected, simulating paywall dismissal but allowing access');
      setPaywallResult('dismissed');
      // Set subscribed to true for test user even when dismissed
      setIsSubscribed(true);
      return 'dismissed';
    }
    
    try {
      setPaywallResult(null); // Reset result
      
      const result = await superwallService.presentPaywallWithResult(triggerId);
      setPaywallResult(result);
      
      // Refresh subscription status after paywall interaction
      await checkSubscription();
      
      return result;
    } catch (error) {
      console.error('[Superwall] Hook failed to show paywall:', error);
      return 'dismissed';
    }
  };

  return {
    isSubscribed,
    isLoading,
    showPaywall,
    checkSubscription,
    paywallResult,
  };
} 