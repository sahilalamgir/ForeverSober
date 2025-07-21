# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Essential Commands:**
- `npm start` or `expo start` - Start the development server
- `expo run:ios` - Run on iOS simulator  
- `expo run:ios -d "iPhone 16 Pro"` - Run on specific iOS simulator
- `expo run:android` - Run on Android emulator
- `expo start --web` - Run web version
- `npm test` - Run Jest tests in watch mode
- `expo lint` - Run ESLint

**Note:** This app requires a development build (not Expo Go) due to Superwall integration.

## Architecture Overview

**SOBR** is a React Native Expo app focused on sobriety and recovery support with the following key architecture:

### Core Technologies
- **React Native + Expo SDK 52** - Cross-platform mobile development
- **TypeScript** - Type safety throughout
- **Expo Router** - File-based navigation with typed routes
- **Supabase** - Backend with authentication and database
- **Superwall** - Paywall and subscription management
- **React Query (@tanstack/react-query)** - Data fetching and state management

### Authentication & Backend
- **Supabase Auth** with Google Sign-In and Apple Authentication support
- Custom `AuthContext` that handles sign-out and account deletion with comprehensive cache clearing
- Edge functions for AI task generation using OpenAI GPT-4o-mini
- Database migrations for subscriptions and task generations

### App Structure
**File-based routing** with these main sections:
- `app/(auth)/` - Authentication screens (sign-up)
- `app/(tabs)/` - Main tab navigation (home, journal, tasks, profile)
- `app/(tabs)/(features)/` - Settings and profile features
- `app/(legal)/` - Privacy policy and terms
- `app/onboarding/` - Multi-step onboarding flow

### Key Features
1. **AI-Powered Task Generation** - Personalized daily tasks based on onboarding responses
2. **Journal System** - Mood tracking, craving logging, and progress monitoring
3. **Sobriety Timer** - Tracks time since last drink with savings calculation
4. **Panic Button** - Emergency support with motivational content
5. **Onboarding Flow** - Comprehensive setup collecting user preferences and recovery context

### State Management
- **Context Providers** for auth, onboarding, tab visibility, and alerts
- **AsyncStorage** for local data persistence
- **React Query** for server state management

### Custom Components
- Extensive component library in `components/` organized by feature
- Themed components using React Navigation themes
- Reusable UI components with proper TypeScript interfaces

### Development Tools
- **Development Reset Button** - Clears all app data during development
- Comprehensive error handling and logging
- Haptic feedback integration

## Important Implementation Notes

### Authentication Flow
The app uses Supabase auth with extensive cleanup on sign-out:
- Clears user-specific cached data
- Removes general app data
- Handles both successful and failed sign-out scenarios

### AI Task System
Tasks are generated via Supabase Edge Functions calling OpenAI API:
- Considers user's onboarding responses for personalization
- Falls back to standard tasks if AI generation fails
- 8 categories: fitness, nutrition, mindfulness, learning, social, creativity, nature, selfcare

### Cursor Rules Integration
The `.cursorrules` file emphasizes:
- Functional components with hooks
- Expo SDK best practices
- TypeScript usage
- Proper navigation patterns
- StyleSheet for styling

### Environment Setup
Requires environment variables for:
- Supabase URL and anon key
- Superwall configuration
- Various API integrations

### Testing
Uses Jest with Expo preset for unit testing of components and utilities.