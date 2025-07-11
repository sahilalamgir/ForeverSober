import { Platform } from 'react-native'
import * as AppleAuthentication from 'expo-apple-authentication'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { supabase } from './supabase'

// Configure Google Sign-In for SOBR
GoogleSignin.configure({
  // ✅ SAFE TO HARDCODE: OAuth 2.0 Client IDs are public identifiers
  // These are restricted by bundle ID and authorized domains in Google Console
  // 
  // ⚠️  IMPORTANT: The webClientId MUST match the Client ID configured in your Supabase Dashboard
  // Go to: Supabase Dashboard → Authentication → Providers → Google
  // 
  // TODO: Update these for SOBR production:
  // 1. Go to https://console.cloud.google.com/
  // 2. APIs & Services → Credentials
  // 3. Create OAuth 2.0 Client ID for iOS (bundle: com.rjoshi2017.sobr)
  // 4. Create OAuth 2.0 Client ID for Web (for Supabase integration)
  iosClientId: '948765596283-pf6a9jvs5q9c0jjnk42va9jlk9mc6vio.apps.googleusercontent.com',
  webClientId: '948765596283-dnir680c5s6np49qgcthmarrm0ucta0u.apps.googleusercontent.com', // MUST match Supabase Dashboard
  
  // For Android (when you add Android support)
  // androidClientId: 'YOUR_GOOGLE_ANDROID_CLIENT_ID.apps.googleusercontent.com',
  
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

      // 🔍 DEBUG: Log the token details
      console.log('🔍 Google Sign-In Debug Info:')
      console.log('- ID Token received:', userInfo.data.idToken ? 'YES' : 'NO')
      console.log('- User email:', userInfo.data.user?.email)
      console.log('- User name:', userInfo.data.user?.name)
      
      // Decode the token to see the audience (for debugging)
      try {
        const tokenParts = userInfo.data.idToken.split('.')
        const payload = JSON.parse(atob(tokenParts[1]))
        console.log('- Token audience (aud):', payload.aud)
        console.log('- Token issuer (iss):', payload.iss)
        console.log('- Token expires:', new Date(payload.exp * 1000))
      } catch (decodeError) {
        console.log('- Could not decode token for debugging')
      }

      // Sign in with Supabase using Google ID token
      console.log('🔍 Attempting Supabase authentication...')
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: userInfo.data.idToken,
      })

      if (error) {
        console.error('🚨 Supabase authentication error:', error)
        throw error
      }

      console.log('✅ Supabase authentication successful!')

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

  // Delete account - permanently delete user account and all associated data
  static async deleteAccount(): Promise<void> {
    try {
      console.log('Starting account deletion process...')
      
      // Get current session to send auth token
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      if (sessionError || !session?.access_token) {
        throw new Error('No valid session found')
      }
      
      // Call the Edge Function to securely delete the account
      const { data, error } = await supabase.functions.invoke('delete-account', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      })
      
      if (error) {
        console.error('Edge function error:', error)
        throw new Error(error.message || 'Failed to delete account')
      }
      
      if (!data?.success) {
        throw new Error(data?.error || 'Account deletion failed')
      }
      
      console.log('Account deletion completed successfully')
      
      // The user will be automatically signed out when the account is deleted
      // But we'll also call signOut to clean up local state
      await this.signOut()
      
    } catch (error) {
      console.error('Delete account error:', error)
      throw error
    }
  }

  // Get current user
  static async getCurrentUser(): Promise<AuthUser | null> {
    console.log('[AuthService] 🔍 Getting current user...')
    try {
      // First check if we have a valid session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      
      if (sessionError) {
        console.error('[AuthService] ❌ Session error:', sessionError)
        return null
      }
      
      if (!session?.user) {
        console.log('[AuthService] 🚫 No active session found')
        return null
      }
      
      // Use session data directly to avoid token issues
      const user: AuthUser = {
        id: session.user.id,
        email: session.user.email!,
        name: session.user.user_metadata?.full_name || 
              session.user.user_metadata?.name || 
              session.user.user_metadata?.display_name ||
              'User',
        avatar: session.user.user_metadata?.avatar_url || 
                session.user.user_metadata?.picture,
      }
      
      console.log('[AuthService] ✅ Current user retrieved:', user.email)
      return user
    } catch (error) {
      console.error('[AuthService] ❌ Get current user error:', error)
      return null
    }
  }

  // 🧪 TEMPORARY: Test Supabase Google configuration
  static async testSupabaseGoogleConfig(): Promise<void> {
    try {
      console.log('🧪 Testing Supabase Google configuration...')
      
      // Try to get the current session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      console.log('- Current session:', session ? 'EXISTS' : 'NONE')
      
      // Try to get the user
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      console.log('- Current user:', user ? user.email : 'NONE')
      
      // Check if Google provider is configured
      console.log('- Supabase URL:', process.env.EXPO_PUBLIC_SUPABASE_URL)
      console.log('- Auth URL:', `${process.env.EXPO_PUBLIC_SUPABASE_URL}/auth/v1`)
      
    } catch (error) {
      console.error('🚨 Supabase test error:', error)
    }
  }

  // Check auth state
  static onAuthStateChange(callback: (user: AuthUser | null) => void) {
    console.log('[AuthService] 🔄 Setting up auth state change listener')
    
    return supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('[AuthService] 🎯 Auth state change event:', event)
      console.log('[AuthService] 📊 Session exists:', !!session)
      console.log('[AuthService] 👤 Session user:', session?.user?.email || 'null')
      
      if (session?.user) {
        // Use the session data directly instead of calling getCurrentUser()
        // This ensures we're using fresh, non-expired token data
        const user: AuthUser = {
          id: session.user.id,
          email: session.user.email!,
          name: session.user.user_metadata?.full_name || 
                session.user.user_metadata?.name || 
                session.user.user_metadata?.display_name ||
                'User',
          avatar: session.user.user_metadata?.avatar_url || 
                  session.user.user_metadata?.picture,
        }
        console.log('[AuthService] ✅ Auth state: User authenticated -', user.email)
        callback(user)
      } else {
        console.log('[AuthService] 🚪 Auth state: User signed out')
        callback(null)
      }
    })
  }
} 