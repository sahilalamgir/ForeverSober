import { Platform } from 'react-native'
import * as AppleAuthentication from 'expo-apple-authentication'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { supabase } from './supabase'

// Configure Google Sign-In
GoogleSignin.configure({
  // IMPORTANT: Replace these with REAL Client IDs from Google Cloud Console
  // 1. Go to https://console.cloud.google.com/
  // 2. APIs & Services → Credentials
  // 3. Create OAuth 2.0 Client ID for iOS (bundle: com.rjoshi2017.studynowai)
  // 4. Create OAuth 2.0 Client ID for Web (for Supabase)
  iosClientId: '4385680904-2c2ug3l7sjpe6bard8i1c0c0601vmec8.apps.googleusercontent.com',
  // For Android (when you add Android support)
  // androidClientId: 'YOUR_GOOGLE_ANDROID_CLIENT_ID.apps.googleusercontent.com',
  webClientId: '4385680904-mjuh8tg7io2te32fo32b581heedefduu.apps.googleusercontent.com', // Required for Supabase
  scopes: ['openid', 'profile', 'email'],
  offlineAccess: false,
})

export interface AuthUser {
  id: string
  email: string
  name: string
  avatar?: string
}

export class AuthService {
  // Apple Sign-In
  static async signInWithApple(): Promise<AuthUser | null> {
    try {
      // Check if Apple Sign-In is available
      const isAvailable = await AppleAuthentication.isAvailableAsync()
      if (!isAvailable) {
        throw new Error('Apple Sign-In is not available on this device')
      }

      // Request Apple authentication
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      })

      // Sign in with Supabase using Apple ID token
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'apple',
        token: credential.identityToken!,
      })

      if (error) throw error

      // Return user data
      return {
        id: data.user!.id,
        email: data.user!.email!,
        name: credential.fullName?.givenName 
          ? `${credential.fullName.givenName} ${credential.fullName.familyName || ''}`.trim()
          : data.user!.user_metadata?.full_name || 'User',
        avatar: data.user!.user_metadata?.avatar_url,
      }
    } catch (error) {
      console.error('Apple Sign-In error:', error)
      throw error
    }
  }

  // Google Sign-In
  static async signInWithGoogle(): Promise<AuthUser | null> {
    try {
      // Check if device supports Google Play Services
      await GoogleSignin.hasPlayServices()

      // Sign in with Google
      const userInfo = await GoogleSignin.signIn()
      
      if (!userInfo.data?.idToken) {
        throw new Error('No ID token received from Google')
      }

      // Sign in with Supabase using Google ID token
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: userInfo.data.idToken,
      })

      if (error) throw error

      // Return user data
      return {
        id: data.user!.id,
        email: data.user!.email!,
        name: userInfo.data.user?.name || data.user!.user_metadata?.full_name || 'User',
        avatar: userInfo.data.user?.photo || data.user!.user_metadata?.avatar_url,
      }
    } catch (error) {
      console.error('Google Sign-In error:', error)
      throw error
    }
  }

  // Sign out
  static async signOut(): Promise<void> {
    try {
      // Sign out from Supabase
      await supabase.auth.signOut()
      
      // Sign out from Google if signed in
      try {
        await GoogleSignin.signOut()
      } catch (error) {
        // User might not be signed in with Google, ignore error
      }
    } catch (error) {
      console.error('Sign out error:', error)
      throw error
    }
  }
  // Get current user
  static async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return null

      return {
        id: user.id,
        email: user.email!,
        name: user.user_metadata?.full_name || user.user_metadata?.name || 'User',
        avatar: user.user_metadata?.avatar_url || user.user_metadata?.picture,
      }
    } catch (error) {
      console.error('Get current user error:', error)
      return null
    }
  }

  // Check auth state
  static onAuthStateChange(callback: (user: AuthUser | null) => void) {
    return supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const user = await this.getCurrentUser()
        callback(user)
      } else {
        callback(null)
      }
    })
  }
} 