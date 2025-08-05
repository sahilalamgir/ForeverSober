import { useEffect, useState } from 'react';
import { Platform, NativeModules, NativeEventEmitter } from 'react-native';
import { SubscriptionStatus } from '@superwall/react-native-superwall';
import { superwallService } from '@/services/superwall';
import { useAuth } from '@/contexts/AuthContext';

export function useSuperwall() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [paywallResult, setPaywallResult] = useState<'purchased' | 'dismissed' | 'restored' | null>(null);
  const [restoreStatus, setRestoreStatus] = useState<'idle' | 'restoring' | 'success' | 'failed'>('idle');
  const { user } = useAuth();

  // Apple reviewer test account
  const REVIEWER_EMAIL = 'unreachableslabs.testuser@gmail.com';

  /**
   * Checks if current user is the Apple reviewer test account
   */
  const isReviewerAccount = (): boolean => {
    return user?.email === REVIEWER_EMAIL;
  };

  /**
   * Checks if user should have access (subscription or reviewer account)
   */
  const hasAccess = (): boolean => {
    if (!user?.id) {
      if (__DEV__) {
        console.log('[Superwall] No current user, denying access');
      }
      return false;
    }
    
    // Check if current user is reviewer account
    const isReviewer = isReviewerAccount();
    
    // Check subscription status
    const hasSubscription = isSubscribed;
    
    if (__DEV__) {
      console.log('[Superwall] Access check for user:', user.id, {
        isReviewer,
        hasSubscription,
        finalAccess: hasSubscription || isReviewer
      });
    }
    
    return hasSubscription || isReviewer;
  };

  // SECURITY FIX: Simplified user change handler
  useEffect(() => {
    if (__DEV__) {
      console.log('[Superwall] User changed, resetting subscription state');
    }
    
    // Reset subscription state when user changes
    setIsSubscribed(false);
    setIsLoading(true);
    setPaywallResult(null);
    setRestoreStatus('idle');
    
    if (user?.id) {
      // User logged in - check subscription after a short delay
      const timeoutId = setTimeout(async () => {
        await checkSubscription();
      }, 1000);
      
      return () => clearTimeout(timeoutId);
    } else {
      // No user logged in
      setIsSubscribed(false);
      setIsLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    if (Platform.OS === 'web') {
      setIsLoading(false);
      return;
    }

    superwallService.initialize();
    
    // Don't call checkSubscription here anymore - it's handled in the user change effect above

    // PRODUCTION ENHANCEMENT: Listen for Superwall events including restore and user identification
    let eventEmitter: NativeEventEmitter | null = null;
    let restoreListener: any = null;
    let purchaseListener: any = null;
    let userIdentificationListener: any = null;

    try {
      if (NativeModules.Superwall) {
        eventEmitter = new NativeEventEmitter(NativeModules.Superwall);
        
        // Listen for user identification completion
        userIdentificationListener = eventEmitter.addListener('superwallEvent', (event) => {
          if (__DEV__) {
            console.log('[Superwall] Event received:', event);
          }
          
          // When user identification is complete, it's safe to check subscription
          if (event.type === 'user_identified' && user?.id) {
            if (__DEV__) {
              console.log('[Superwall] User identification complete, checking subscription...');
            }
            // Small delay to ensure all internal state is updated
            setTimeout(() => checkSubscription(), 500);
          }
        });
        
        // Listen for restore events
        restoreListener = eventEmitter.addListener('superwallEvent', (event) => {
          if (event.type === 'restore_start') {
            setRestoreStatus('restoring');
          } else if (event.type === 'restore_complete') {
            setRestoreStatus('success');
            setPaywallResult('restored');
            // Refresh subscription status after restore
            setTimeout(() => checkSubscription(), 1000);
          } else if (event.type === 'restore_fail') {
            setRestoreStatus('failed');
          }
        });

        // Listen for purchase events to distinguish from restores
        purchaseListener = eventEmitter.addListener('superwallEvent', (event) => {
          if (event.type === 'transaction_complete') {
            // This is a new purchase, not a restore
            setPaywallResult('purchased');
            setTimeout(() => checkSubscription(), 1000);
          }
        });
      }
    } catch (error) {
      if (__DEV__) {
        console.warn('[Superwall] Could not set up event listeners:', error);
      }
    }

    return () => {
      if (restoreListener) {
        restoreListener.remove();
      }
      if (purchaseListener) {
        purchaseListener.remove();
      }
      if (userIdentificationListener) {
        userIdentificationListener.remove();
      }
    };
  }, []); // Only run once for initialization

  const checkSubscription = async (): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      if (!user?.id) {
        if (__DEV__) {
          console.log('[Superwall] No current user, cannot check subscription');
        }
        setIsSubscribed(false);
        return false;
      }
      
      if (__DEV__) {
        console.log('[Superwall] Checking subscription status for user:', user?.id);
      }
      
      const status = await superwallService.getSubscriptionStatus();
      const isActive = status === SubscriptionStatus.ACTIVE;
      
      if (__DEV__) {
        console.log('[Superwall] Subscription status:', status, 'isActive:', isActive);
      }
      
      setIsSubscribed(isActive);
      return isActive;
    } catch (error) {
      if (__DEV__) {
        console.error('[Superwall] Subscription check failed:', error);
      }
      
      // On error, assume not subscribed for security
      setIsSubscribed(false);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const showPaywall = async (triggerId: string): Promise<'purchased' | 'dismissed' | 'restored'> => {
    if (isLoading || Platform.OS === 'web') {
      if (__DEV__) {
        console.log('[Superwall] Hook skipping paywall - loading or web platform');
      }
      return 'dismissed';
    }

    // Special handling for Apple reviewer account
    if (isReviewerAccount()) {
      if (__DEV__) {
        console.log('[Superwall] Reviewer account detected - showing paywall for demo then granting access');
      }
      
      try {
        // Show paywall for demonstration purposes
        const result = await superwallService.presentPaywallWithResult(triggerId);
        
        // Regardless of result, treat reviewer as having access
        if (result === 'dismissed') {
          if (__DEV__) {
            console.log('[Superwall] Reviewer dismissed paywall - granting automatic access');
          }
          // For reviewer, dismissal counts as "purchased" for access purposes
          setPaywallResult('purchased');
          return 'purchased';
        }
        
        // If they actually purchased or restored, handle normally
        setPaywallResult(result);
        return result;
      } catch (error) {
        if (__DEV__) {
          console.error('[Superwall] Paywall error for reviewer, granting access anyway:', error);
        }
        // Even on error, grant access to reviewer
        setPaywallResult('purchased');
        return 'purchased';
      }
    }
    
    try {
      setPaywallResult(null); // Reset result
      setRestoreStatus('idle'); // Reset restore status
      
      if (__DEV__) {
        console.log('[Superwall] Hook presenting paywall for trigger:', triggerId);
      }
      
      const result = await superwallService.presentPaywallWithResult(triggerId);
      
      // Check if this was actually a restore based on our event tracking
      if (restoreStatus === 'success') {
        setPaywallResult('restored');
        return 'restored';
      }
      
      setPaywallResult(result);
      
      if (__DEV__) {
        console.log('[Superwall] Hook paywall result:', result);
      }
      
      // Refresh subscription status after paywall interaction
      if (result === 'purchased') {
        // Add a small delay to ensure subscription is processed
        await checkSubscription();
      }
      
      return result;
    } catch (error) {
      if (__DEV__) {
        console.error('[Superwall] Hook failed to show paywall:', error);
      }
      setPaywallResult('dismissed');
      return 'dismissed';
    }
  };

  const resetRestoreStatus = () => {
    setRestoreStatus('idle');
  };

  /**
   * Identifies a user with Superwall
   */
  const identifyUser = async (userId: string): Promise<void> => {
    try {
      await superwallService.identifyUser(userId);
      if (__DEV__) {
        console.log('[Superwall] Hook identified user:', userId);
      }
    } catch (error) {
      console.error('[Superwall] Hook failed to identify user:', error);
      throw error;
    }
  };

  /**
   * Resets Superwall user data and clears assignments
   */
  const resetUser = async (): Promise<void> => {
    try {
      await superwallService.resetUser();
      if (__DEV__) {
        console.log('[Superwall] Hook reset user data');
      }
    } catch (error) {
      console.error('[Superwall] Hook failed to reset user data:', error);
      throw error;
    }
  };

  /**
   * Gets the currently identified user ID
   */
  const getCurrentUserId = (): string | null => {
    return superwallService.getCurrentUserId();
  };

  return {
    isSubscribed,
    isLoading,
    showPaywall,
    checkSubscription,
    paywallResult,
    restoreStatus,
    resetRestoreStatus,
    identifyUser,
    resetUser,
    getCurrentUserId,
    isReviewerAccount,
    hasAccess,
  };
}