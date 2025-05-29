import React from 'react'
import { View, ActivityIndicator, StyleSheet } from 'react-native'
import { useAuth } from '@/contexts/AuthContext'
import { Redirect } from 'expo-router'

export default function Index() {
  const { user, loading } = useAuth()

  // Show loading spinner while checking auth state
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1A8DFF" />
      </View>
    )
  }

  // If user is authenticated, let OnboardingContext handle navigation
  // It will check subscription status and redirect appropriately
  if (user) {
    return <Redirect href="/(tabs)" />
  }

  // If not authenticated, redirect to sign-up
  return <Redirect href="/(auth)/sign-up" />
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
}) 