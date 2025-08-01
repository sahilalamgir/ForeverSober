import { Platform } from 'react-native';
import Superwall, { SubscriptionStatus } from '@superwall/react-native-superwall';
import { createSuperwallConfig } from '@/config/superwall';

class SuperwallService {
  private static instance: SuperwallService;
  private initialized = false;
  private paywallCallbacks: Map<string, (result: 'purchased' | 'dismissed' | 'restored') => void> = new Map();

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
      console.log('[Superwall] Initialized successfully');
    } catch (error) {
      console.error('[Superwall] Initialization failed:', error);
    }
  }

  async identifyUser(userId: string): Promise<void> {
    if (!this.initialized) {
      console.warn('[Superwall] Cannot identify user - not initialized');
      return;
    }

    try {
      console.log('[Superwall] Identifying user:', userId);
      await Superwall.shared.identify(userId);
    } catch (error) {
      console.error('[Superwall] Failed to identify user:', error);
    }
  }

  async resetUser(): Promise<void> {
    if (!this.initialized) {
      console.warn('[Superwall] Cannot reset user - not initialized');
      return;
    }

    try {
      console.log('[Superwall] Resetting user identity');
      await Superwall.shared.reset();
    } catch (error) {
      console.error('[Superwall] Failed to reset user:', error);
    }
  }

  async presentPaywall(triggerId: string): Promise<void> {
    try {
      console.log('[Superwall] Presenting paywall for trigger:', triggerId);
      await Superwall.shared.register(triggerId);
    } catch (error) {
      console.error('[Superwall] Failed to present paywall:', error);
      throw error;
    }
  }

  async presentPaywallWithResult(triggerId: string): Promise<'purchased' | 'dismissed' | 'restored'> {
    try {
      console.log('[Superwall] Presenting paywall for trigger:', triggerId);
      
      // Create a promise that resolves when we get the result via events
      const resultPromise = new Promise<'purchased' | 'dismissed' | 'restored'>((resolve) => {
        // Store the callback for this trigger
        this.paywallCallbacks.set(triggerId, resolve);
        
        // Set a timeout in case events don't fire
        setTimeout(() => {
          if (this.paywallCallbacks.has(triggerId)) {
            this.paywallCallbacks.delete(triggerId);
            console.log('[Superwall] Timeout - checking subscription status as fallback');
            // Check subscription status to determine if purchase succeeded
            this.getSubscriptionStatus().then(status => {
              const result = status === SubscriptionStatus.ACTIVE ? 'purchased' : 'dismissed';
              console.log('[Superwall] Timeout fallback result:', result);
              resolve(result);
            }).catch(() => {
              console.log('[Superwall] Subscription check failed, assuming dismissed');
              resolve('dismissed');
            });
          }
        }, 5000); // 5 second timeout
      });
      
      // Present the paywall
      await Superwall.shared.register(triggerId);
      
      // Wait for the result via events or timeout
      const result = await resultPromise;
      
      return result;
      
    } catch (error) {
      console.error('[Superwall] Failed to present paywall:', error);
      // Clean up callback on error
      this.paywallCallbacks.delete(triggerId);
      return 'dismissed';
    }
  }

  async getSubscriptionStatus(): Promise<SubscriptionStatus> {
    try {
      const status = await Superwall.shared.getSubscriptionStatus();
      console.log('[Superwall] Current subscription status:', status);
      return status;
    } catch (error) {
      console.error('[Superwall] Failed to get subscription status:', error);
      return SubscriptionStatus.UNKNOWN;
    }
  }
}

export const superwallService = SuperwallService.getInstance(); 