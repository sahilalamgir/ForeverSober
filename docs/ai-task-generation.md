# AI Task Generation Integration

This document explains how the AI-powered task generation works in the SOBR app.

## Overview

The app now uses OpenAI GPT-4o-mini to generate personalized daily tasks based on each user's onboarding responses. This replaces the previous hardcoded task system with intelligent, recovery-focused recommendations.

## Architecture

```
User Onboarding Answers (AsyncStorage)
         ↓
React Native App (useTaskGeneration hook)
         ↓
Supabase Edge Function (generate-tasks)
         ↓
OpenAI GPT-4o-mini API
         ↓
Formatted Tasks (JSON)
         ↓
Tasks Screen (8 personalized tasks)
```

## Components

### 1. Supabase Edge Function (`/supabase/functions/generate-tasks/`)
- **Purpose**: Server-side function that calls OpenAI API
- **Input**: User's onboarding answers
- **Output**: 8 formatted tasks in app structure
- **Security**: User authentication required
- **Error Handling**: Comprehensive error responses

### 2. React Native Hook (`/hooks/useTaskGeneration.ts`)
- **Purpose**: Client-side interface for AI task generation
- **Features**: Loading states, error handling, AsyncStorage integration
- **Usage**: `const { generateAITasks, isGenerating, error } = useTaskGeneration()`

### 3. Updated Tasks Screen (`/app/(tabs)/tasks.tsx`)
- **Enhanced**: Now uses AI generation instead of hardcoded tasks
- **Fallback**: Provides backup tasks if AI generation fails
- **UX**: Loading states and error handling for better user experience

## Data Flow

### 1. Onboarding Data Collection
```typescript
// When user completes onboarding (app/onboarding/features.tsx)
const onboardingAnswersData = {
  motivation: "health",
  drinking_frequency: "daily", 
  triggers: "stress",
  // ... other answers
};

await AsyncStorage.setItem("onboardingAnswers", JSON.stringify(onboardingAnswersData));
```

### 2. Task Generation Request
```typescript
// When user taps "Generate Tasks" (useTaskGeneration hook)
const aiTasks = await generateAITasks();
```

### 3. Edge Function Processing
```typescript
// In Supabase Edge Function
const prompt = createTaskPrompt(onboardingAnswers);
const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
  // OpenAI API call with recovery-focused prompt
});
```

### 4. Task Formatting
```typescript
// Convert AI response to app format
const formattedTasks: Task[] = generatedTasks.map((task, index) => ({
  id: `ai_generated_${Date.now()}_${index}`,
  title: task.title.trim(),
  description: task.description.trim(),
  category: task.category.toLowerCase().trim(),
  completed: false,
  icon: getIconForTask(task.title, task.description, task.category)
}));
```

## Personalization Features

The AI considers multiple factors from onboarding:

- **Motivation**: Primary reason for quitting alcohol
- **Triggers**: What causes drinking urges
- **Challenges**: Biggest obstacles to sobriety
- **Support System**: Level of external support
- **Coping Mechanisms**: Current stress management
- **Schedule**: Difficult times of day
- **Preferences**: Learning style and tracking preferences
- **Commitment**: Level of dedication to recovery

## Error Handling & Fallbacks

### 1. Network/API Errors
- Shows user-friendly error message
- Offers retry option
- Provides fallback to standard tasks

### 2. Fallback Tasks
If AI generation fails, the app provides 8 standard recovery tasks:
- Morning Meditation
- Drink Water
- Take a Walk
- Read Something
- Connect with Someone
- Practice Gratitude
- Healthy Meal
- Self-Care Time

### 3. Input Validation
- Checks for onboarding answers existence
- Validates user authentication
- Ensures proper task structure

## Task Categories & Icons

### Supported Categories:
- **fitness**: Physical activities (icon: dumbbell, run, etc.)
- **nutrition**: Eating and hydration (icon: food-apple, cup-water)
- **mindfulness**: Mental health (icon: meditation, heart-multiple)
- **learning**: Education and skills (icon: book-open, school)
- **social**: Relationships (icon: account-group, phone)
- **creativity**: Artistic expression (icon: palette, music)
- **nature**: Outdoor activities (icon: pine-tree, hiking)
- **selfcare**: Personal wellness (icon: heart, sleep)

### Icon Selection
The `getIconForTask()` function automatically selects appropriate MaterialCommunityIcons based on keywords in the task title, description, and category.

## Usage Example

```typescript
// In a React Native component
const { generateAITasks, isGenerating, error } = useTaskGeneration();

const handleGenerateTasks = async () => {
  try {
    const tasks = await generateAITasks();
    // tasks is an array of 8 personalized Task objects
    setTodayTasks(tasks);
  } catch (error) {
    // Handle error - show fallback or retry option
    console.error('Task generation failed:', error);
  }
};
```

## Benefits

1. **Personalized**: Tasks match user's specific recovery journey
2. **Intelligent**: AI understands recovery context and challenges
3. **Consistent**: Always generates exactly 8 tasks
4. **Reliable**: Fallback system ensures users always get tasks
5. **Recovery-Focused**: All tasks support sobriety and mental health
6. **Adaptive**: Considers user's triggers, support system, and preferences

## Future Enhancements

- Task difficulty adjustment based on progress
- Time-based task suggestions (morning/evening focus)
- Progress tracking to improve future generations
- Integration with mood tracking for dynamic adjustments 