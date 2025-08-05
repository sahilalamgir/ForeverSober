import { Platform } from 'react-native';
import Superwall, { SubscriptionStatus } from '@superwall/react-native-superwall';
import { createSuperwallConfig } from '@/config/superwall';

class SuperwallService {
  private static instance: SuperwallService;
  private initialized = false;
  private currentUserId: string | null = null;

  private constructor() {}

  static getInstance(): SuperwallService {
    if (!SuperwallService.instance) {
      SuperwallService.instance = new SuperwallService();
    }
    return SuperwallService.instance;
  }

  initialize() {
    if (this.initialized) return;

    const apiKey = Platform.select({
      ios: process.env.EXPO_PUBLIC_SUPERWALL_API_KEY_IOS,
      android: process.env.EXPO_PUBLIC_SUPERWALL_API_KEY_ANDROID,
      default: undefined,
    });

    if (!apiKey) {
      console.warn('[Superwall] No API key found for platform:', Platform.OS);
      return;
    }

    try {
      const options = createSuperwallConfig();
      Superwall.configure(apiKey, options);
      
      this.initialized = true;
      if (__DEV__) {
        console.log('[Superwall] Initialized successfully');
      }
    } catch (error) {
      console.error('[Superwall] Initialization failed:', error);
    }
  }

  /**
   * Identifies a user with Superwall using their unique ID
   * This should be called when a user logs in or when their identity is available
   */
  async identifyUser(userId: string): Promise<void> {
    try {
      if (!this.initialized) {
        this.initialize();
        // Wait for initialization to complete
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      if (__DEV__) {
        console.log('[Superwall] Identifying user with ID:', userId);
      }

      await Superwall.shared.identify(userId);
      this.currentUserId = userId;

      if (__DEV__) {
        console.log('[Superwall] User identified successfully');
      }
    } catch (error) {
      console.error('[Superwall] Failed to identify user:', error);
      throw error;
    }
  }

  /**
   * Resets the Superwall user identity and clears all associated data
   * This should be called when a user logs out
   */
  async resetUser(): Promise<void> {
    try {
      if (!this.initialized) {
        if (__DEV__) {
          console.log('[Superwall] Service not initialized, skipping reset');
        }
        return;
      }

      if (__DEV__) {
        console.log('[Superwall] Resetting user data for user:', this.currentUserId);
      }

      await Superwall.shared.reset();
      this.currentUserId = null;

      if (__DEV__) {
        console.log('[Superwall] User data reset successfully');
      }
    } catch (error) {
      console.error('[Superwall] Failed to reset user data:', error);
      throw error;
    }
  }

  /**
   * Gets the currently identified user ID
   */
  getCurrentUserId(): string | null {
    return this.currentUserId;
  }

  async presentPaywall(triggerId: string): Promise<void> {
    try {
      if (__DEV__) {
        console.log('[Superwall] Presenting paywall for trigger:', triggerId);
      }
      await Superwall.shared.register(triggerId);
    } catch (error) {
      console.error('[Superwall] Failed to present paywall:', error);
      throw error;
    }
  }

  async presentPaywallWithResult(triggerId: string): Promise<'purchased' | 'dismissed'> {
    try {
      if (__DEV__) {
        console.log('[Superwall] Presenting paywall for trigger:', triggerId);
        console.log('[Superwall] Initialized status:', this.initialized);
      }

      if (!this.initialized) {
        console.error('[Superwall] Service not initialized, calling initialize...');
        this.initialize();
        // Wait a bit for initialization
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      
      // Actually present the paywall
      if (__DEV__) {
        console.log('[Superwall] Calling Superwall.shared.register with trigger:', triggerId);
      }
      
      await Superwall.shared.register(triggerId);
      
      if (__DEV__) {
        console.log('[Superwall] Paywall register call completed');
      }

      // Check subscription status after paywall interaction
      
      const subscriptionStatus = await this.getSubscriptionStatus();
      const result = subscriptionStatus === SubscriptionStatus.ACTIVE ? 'purchased' : 'dismissed';
      
      if (__DEV__) {
        console.log('[Superwall] Final subscription status:', subscriptionStatus);
        console.log('[Superwall] Returning result:', result);
      }
      
      return result;
      
    } catch (error) {
      console.error('[Superwall] Failed to present paywall:', error);
      return 'dismissed';
    }
  }

  async getSubscriptionStatus(): Promise<SubscriptionStatus> {
    try {
      const status = await Superwall.shared.getSubscriptionStatus();
      console.log('[Superwall] Subscription status:', status);
      return status;
    } catch (error) {
      console.error('[Superwall] Failed to get subscription status:', error);
      throw error;
    }
  }
}

export const superwallService = SuperwallService.getInstance(); 