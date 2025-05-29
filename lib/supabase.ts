import { AppState } from 'react-native'
import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

// Supabase URL and key are stored in .env.local
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    // Mobile-specific settings
    flowType: 'pkce', // More secure for mobile
    debug: __DEV__, // Enable debug logs in development
  },
  // Global settings
  global: {
    headers: {
      'X-Client-Info': 'supabase-js-react-native',
    },
  },
})

// Enhanced AppState management with error handling
let appStateSubscription: any = null

const handleAppStateChange = (state: string) => {
  try {
    if (state === 'active') {
      supabase.auth.startAutoRefresh()
    } else {
      supabase.auth.stopAutoRefresh()
    }
  } catch (error) {
    console.error('Error managing auth refresh:', error)
  }
}

// Set up the listener
appStateSubscription = AppState.addEventListener('change', handleAppStateChange)

// Export cleanup function for when app unmounts
export const cleanupSupabase = () => {
  if (appStateSubscription) {
    appStateSubscription.remove()
  }
}