import { Platform } from 'react-native';
import Superwall, { SubscriptionStatus, SuperwallDelegate } from '@superwall/react-native-superwall';
import { createSuperwallConfig } from '@/config/superwall';

class SuperwallService implements SuperwallDelegate {
  private static instance: SuperwallService;
  private initialized = false;
  private paywallCallbacks: Map<string, (result: 'purchased' | 'dismissed') => void> = new Map();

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
      
      // Set this service as the delegate to receive events
      Superwall.shared.setDelegate(this);
      
      this.initialized = true;
      console.log('[Superwall] Initialized successfully');
    } catch (error) {
      console.error('[Superwall] Initialization failed:', error);
    }
  }

  // Superwall delegate methods
  subscriptionStatusDidChange(newValue: SubscriptionStatus) {
    console.log('[Superwall] Subscription status changed to:', newValue);
    // You can emit events here if needed
  }

  handleSuperwallEvent(eventName: string, params: any) {
    console.log('[Superwall] Event:', eventName, params);
    
    // Handle purchase completion
    if (eventName === 'transaction_complete' || eventName === 'subscription_start') {
      const triggerId = params?.triggerId || 'unknown';
      const callback = this.paywallCallbacks.get(triggerId);
      if (callback) {
        callback('purchased');
        this.paywallCallbacks.delete(triggerId);
      }
    }
    
    // Handle paywall dismissal
    if (eventName === 'paywall_close' || eventName === 'paywall_decline') {
      const triggerId = params?.triggerId || 'unknown';
      const callback = this.paywallCallbacks.get(triggerId);
      if (callback) {
        callback('dismissed');
        this.paywallCallbacks.delete(triggerId);
      }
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

  async presentPaywallWithResult(triggerId: string): Promise<'purchased' | 'dismissed'> {
    try {
      console.log('[Superwall] Presenting paywall for trigger:', triggerId);
      
      // Create a promise that resolves when we get the result via events
      const resultPromise = new Promise<'purchased' | 'dismissed'>((resolve) => {
        // Store the callback for this trigger
        this.paywallCallbacks.set(triggerId, resolve);
        
        // Set a timeout in case events don't fire
        setTimeout(() => {
          if (this.paywallCallbacks.has(triggerId)) {
            this.paywallCallbacks.delete(triggerId);
            console.log('[Superwall] Timeout - checking subscription status as fallback');
            // Fallback to subscription status check
            this.getSubscriptionStatus().then(status => {
              resolve(status === SubscriptionStatus.ACTIVE ? 'purchased' : 'dismissed');
            }).catch(() => {
              resolve('dismissed');
            });
          }
        }, 30000); // 30 second timeout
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
      console.log('[Superwall] Subscription status:', status);
      return status;
    } catch (error) {
      console.error('[Superwall] Failed to get subscription status:', error);
      throw error;
    }
  }
}

export const superwallService = SuperwallService.getInstance(); 