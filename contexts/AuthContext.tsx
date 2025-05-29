import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthService, AuthUser } from '../lib/auth'
import { clearCache, clearUserCache, persistCache, restoreCache, emergencyCacheClear } from '../lib/queryClient'

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Check if user is already signed in
    const checkUser = async () => {
      try {
        const currentUser = await AuthService.getCurrentUser()
        setUser(currentUser)
        
        // SECURITY FIX: Only restore cache after user is authenticated
        if (currentUser?.id) {
          console.log('User authenticated, restoring cache...')
          await restoreCache(currentUser.id)
        } else {
          console.log('No authenticated user, clearing any cached data...')
          await clearCache()
        }
      } catch (error) {
        console.error('Error checking user:', error)
        // On error, clear all cache for security
        await clearCache()
      } finally {
        setLoading(false)
        setIsInitialized(true)
      }
    }

    checkUser()

    // Listen for auth state changes
    const { data: { subscription } } = AuthService.onAuthStateChange(async (newUser) => {
      const previousUser = user
      setUser(newUser)
      setLoading(false)
      
      // SECURITY FIX: Handle cache during user transitions
      try {
        if (newUser?.id) {
          // User logged in
          console.log('User logged in, managing cache transition...')
          
          // If switching users, clear previous user's cache first
          if (previousUser?.id && previousUser.id !== newUser.id) {
            console.log('Switching users, clearing previous cache...')
            await clearUserCache(previousUser.id)
          }
          
          // Restore new user's cache
          await restoreCache(newUser.id)
        } else {
          // User logged out
          console.log('User logged out, clearing cache...')
          
          // Clear the previous user's cache if we know who they were
          if (previousUser?.id) {
            await clearUserCache(previousUser.id)
          } else {
            // If we don't know the previous user, clear everything
            await clearCache()
          }
        }
      } catch (error) {
        console.error('Error managing cache during auth change:', error)
        // On error, emergency clear all cache
        await emergencyCacheClear()
      }
    })

    return () => {
      subscription?.unsubscribe()
    }
  }, [])

  // SECURITY FIX: Persist cache when user data changes (but not on logout)
  useEffect(() => {
    if (user?.id && isInitialized) {
      // Persist cache periodically for the current user
      const persistInterval = setInterval(async () => {
        try {
          await persistCache(user.id)
        } catch (error) {
          console.error('Error persisting cache:', error)
        }
      }, 5 * 60 * 1000) // Every 5 minutes

      return () => clearInterval(persistInterval)
    }
  }, [user?.id, isInitialized])

  const signOut = async () => {
    try {
      console.log('Starting sign out process...')
      
      // Clear user-specific cache before signing out
      if (user?.id) {
        await clearUserCache(user.id)
      }
      
      // Sign out from auth service
      await AuthService.signOut()
      
      // Clear user state
      setUser(null)
      
      // Emergency cache clear as final safety measure
      await emergencyCacheClear()
      
      console.log('Sign out completed successfully')
    } catch (error) {
      console.error('Error during sign out:', error)
      
      // Even if sign out fails, clear local state and cache
      setUser(null)
      await emergencyCacheClear()
      
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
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