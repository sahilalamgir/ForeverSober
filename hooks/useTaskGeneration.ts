import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  icon: string;
}

interface OnboardingAnswers {
  motivation?: string;
  drinking_duration?: string;
  drinking_frequency?: string;
  triggers?: string;
  quit_attempts?: string;
  biggest_challenge?: string;
  support_system?: string;
  difficult_time?: string;
  stress_coping?: string;
  living_situation?: string;
  tracking_preference?: string;
  learning_style?: string;
  biggest_fear?: string;
  commitment_level?: string;
}

interface UseTaskGenerationReturn {
  generateAITasks: (onboardingAnswers?: OnboardingAnswers) => Promise<Task[]>;
  isGenerating: boolean;
  error: string | null;
  errorType: 'subscription' | 'rate_limit' | 'general' | null;
  generationsRemaining?: number;
}

export const useTaskGeneration = (): UseTaskGenerationReturn => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<'subscription' | 'rate_limit' | 'general' | null>(null);
  const [generationsRemaining, setGenerationsRemaining] = useState<number>();

  const generateAITasks = async (providedAnswers?: OnboardingAnswers): Promise<Task[]> => {
    setIsGenerating(true);
    setError(null);
    setErrorType(null);

    try {
      // Get onboarding answers from AsyncStorage if not provided
      let onboardingAnswers = providedAnswers;
      
      if (!onboardingAnswers) {
        const savedAnswers = await AsyncStorage.getItem('onboardingAnswers');
        if (savedAnswers) {
          onboardingAnswers = JSON.parse(savedAnswers);
        } else {
          throw new Error('No onboarding answers found. Please complete the onboarding process.');
        }
      }

      // Get current user session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError || !session) {
        throw new Error('User not authenticated');
      }

      // Call the Supabase Edge Function
      const { data, error: functionError } = await supabase.functions.invoke('generate-tasks', {
        body: {
          onboardingAnswers
        }
      });

      if (functionError) {
        console.error('Function error:', functionError);
        
        // Handle specific error types based on status code or message
        if (functionError.message?.includes('Active subscription required') || 
            data?.error === 'Active subscription required') {
          setErrorType('subscription');
          throw new Error(data?.message || 'You need an active subscription to generate personalized tasks.');
        } else if (functionError.message?.includes('Rate limit exceeded') || 
                   data?.error === 'Rate limit exceeded') {
          setErrorType('rate_limit');
          throw new Error(data?.message || 'You have reached the maximum number of task generations for today.');
        } else {
          setErrorType('general');
          throw new Error(functionError.message || 'Failed to generate tasks');
        }
      }

      if (!data?.success || !data?.tasks) {
        // Check for specific error responses
        if (data?.error === 'Active subscription required') {
          setErrorType('subscription');
          throw new Error(data?.message || 'You need an active subscription to generate personalized tasks.');
        } else if (data?.error === 'Rate limit exceeded') {
          setErrorType('rate_limit');
          throw new Error(data?.message || 'You have reached the maximum number of task generations for today.');
        } else {
          setErrorType('general');
          throw new Error(data?.error || 'Invalid response from task generation service');
        }
      }

      // Validate the returned tasks
      const tasks: Task[] = data.tasks;
      
      if (!Array.isArray(tasks) || tasks.length !== 8) {
        throw new Error('Invalid number of tasks received');
      }

      // Validate each task structure
      tasks.forEach((task, index) => {
        if (!task.id || !task.title || !task.description || !task.category || !task.icon) {
          throw new Error(`Invalid task structure at index ${index}`);
        }
      });

      // Update generations remaining if provided
      if (typeof data.generationsRemaining === 'number') {
        setGenerationsRemaining(data.generationsRemaining);
      }

      return tasks;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Task generation error:', err);
      throw err;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateAITasks,
    isGenerating,
    error,
    errorType,
    generationsRemaining
  };
}; 