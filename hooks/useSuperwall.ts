import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { SubscriptionStatus } from '@superwall/react-native-superwall';
import { superwallService } from '@/services/superwall';

export function useSuperwall() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [paywallResult, setPaywallResult] = useState<'purchased' | 'dismissed' | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') {
      setIsLoading(false);
      return;
    }

    superwallService.initialize();
    checkSubscription();
  }, []);

  const checkSubscription = async (): Promise<boolean> => {
    try {
      const status = await superwallService.getSubscriptionStatus();
      const isActive = status === SubscriptionStatus.ACTIVE;
      
      // FOR TESTING - always return true to bypass subscription checks
      // Comment out the line below and uncomment the next line to re-enable subscription checks
      setIsSubscribed(true); // Always set to true for testing
      // setIsSubscribed(isActive); // Uncomment this line to re-enable real subscription checks
      
      return true; // Always return true for testing
      // return isActive; // Uncomment this line to re-enable real subscription checks
    } catch (error) {
      console.error('[Superwall] Hook subscription check failed:', error);
      setIsSubscribed(true); // Set to true even on error for testing
      // setIsSubscribed(false); // Uncomment this line to re-enable real subscription checks
      return true; // Return true even on error for testing
      // return false; // Uncomment this line to re-enable real subscription checks
    } finally {
      setIsLoading(false);
    }
  };

  const showPaywall = async (triggerId: string): Promise<'purchased' | 'dismissed'> => {
    if (isLoading || Platform.OS === 'web') return 'dismissed';
    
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