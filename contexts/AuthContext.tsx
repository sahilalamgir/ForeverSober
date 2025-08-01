import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthService, AuthUser } from '../lib/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  signOut: () => Promise<void>
  deleteAccount: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Listen for auth state changes - this handles everything including initial state
    console.log('[AuthContext] Setting up auth state listener...')
    const { data: { subscription } } = AuthService.onAuthStateChange(async (newUser) => {
      console.log('[AuthContext] Auth state changed:', newUser?.email || 'Signed out')
      setUser(newUser)
      setLoading(false)
    })

    return () => {
      console.log('[AuthContext] Cleaning up auth state listener')
      subscription?.unsubscribe()
    }
  }, [])

  const signOut = async () => {
    try {
      console.log('Starting sign out process...')
      
      // Sign out from auth service
      await AuthService.signOut()
      
      // Clear all user-related cached data for privacy and security
      const userId = user?.id
      if (userId) {
        console.log('Clearing user-specific cached data...')
        
        // Clear user-specific data
        const userSpecificKeys = [
          `journal_entries_${userId}`,
          `tasks_last_generated_${userId}`,
          `historical_tasks_${userId}`,
        ]
        
        // Get all AsyncStorage keys to find user-specific entries
        const allKeys = await AsyncStorage.getAllKeys()
        const userKeys = allKeys.filter(key => 
          key.includes(`_${userId}_`) || 
          key.includes(`${userId}`)
        )
        
        // Combine all keys to remove
        const keysToRemove = [...userSpecificKeys, ...userKeys]
        
        if (keysToRemove.length > 0) {
          await AsyncStorage.multiRemove(keysToRemove)
          console.log(`Cleared ${keysToRemove.length} user-specific cache entries`)
        }
      }
      
      // Clear general app data that should reset on sign out
      const generalKeysToRemove = [
        'sobrietyStartTime',
        'costPerDrink', 
        'drinksPerDay',
        'onboardingAnswers',
        'personalInfo',
        'emergencyContacts',
        'privacySettings',
        'notificationSettings', 
        'recoverySettings',
        'userInterests',
        'hasCompletedOnboarding',
        'onboardingContextSubscription'
      ]
      
      await AsyncStorage.multiRemove(generalKeysToRemove)
      console.log('Cleared general app data')
      
      // Clear user state
      setUser(null)
      
      console.log('Sign out completed successfully')
    } catch (error) {
      console.error('Error during sign out:', error)
      
      // Even if sign out fails, clear local state for security
      setUser(null)
      
      throw error
    }
  }

  const deleteAccount = async () => {
    try {
      console.log('Starting account deletion from context...')
            
      // Call the AuthService deleteAccount method
      await AuthService.deleteAccount()
      
      // Clear all cached data (same as sign out)
      const userId = user?.id
      if (userId) {
        console.log('Clearing user-specific cached data...')
        
        const userSpecificKeys = [
          `journal_entries_${userId}`,
          `tasks_last_generated_${userId}`,
          `historical_tasks_${userId}`,
        ]
        
        const allKeys = await AsyncStorage.getAllKeys()
        const userKeys = allKeys.filter(key => 
          key.includes(`_${userId}_`) || 
          key.includes(`${userId}`)
        )
        
        const keysToRemove = [...userSpecificKeys, ...userKeys]
        
        if (keysToRemove.length > 0) {
          await AsyncStorage.multiRemove(keysToRemove)
          console.log(`Cleared ${keysToRemove.length} user-specific cache entries`)
        }
      }
      
      const generalKeysToRemove = [
        'sobrietyStartTime',
        'costPerDrink', 
        'drinksPerDay',
        'onboardingAnswers',
        'personalInfo',
        'emergencyContacts',
        'privacySettings',
        'notificationSettings', 
        'recoverySettings',
        'userInterests',
        'hasCompletedOnboarding',
        'onboardingContextSubscription'
      ]
      
      await AsyncStorage.multiRemove(generalKeysToRemove)
      console.log('Cleared general app data')
      
      // Clear user state
      setUser(null)
      
      console.log('Account deletion completed successfully')
    } catch (error) {
      console.error('Error during account deletion:', error)
      
      // Even if deletion fails, clear local state for security
      setUser(null)
      
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signOut, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}