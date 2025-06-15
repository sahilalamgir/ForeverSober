import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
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

interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  icon: string;
}

const iconMapping: Record<string, string> = {
  // Fitness & Physical
  'fitness': 'dumbbell',
  'exercise': 'run',
  'yoga': 'meditation',
  'sport': 'soccer',
  'strength': 'weight-lifter',
  'cardio': 'heart-pulse',
  'walk': 'walk',
  'bike': 'bike',
  'swimming': 'swim',
  
  // Nutrition & Health
  'nutrition': 'food-apple',
  'cooking': 'chef-hat',
  'meal': 'food-variant',
  'water': 'cup-water',
  'health': 'medical-bag',
  'vitamins': 'pill',
  
  // Mindfulness & Mental Health
  'mindfulness': 'meditation',
  'meditation': 'meditation',
  'breathing': 'lungs',
  'journal': 'notebook',
  'gratitude': 'heart-multiple',
  'therapy': 'brain',
  'mental': 'brain',
  'stress': 'lightning-bolt',
  'relaxation': 'sleep',
  
  // Learning & Growth
  'learning': 'school',
  'reading': 'book-open-page-variant',
  'skill': 'certificate',
  'language': 'translate',
  'technology': 'laptop',
  'education': 'book-open',
  'course': 'play-circle',
  
  // Social & Relationships
  'social': 'account-group',
  'family': 'home-group',
  'friends': 'account-multiple',
  'community': 'account-group',
  'volunteer': 'hand-heart',
  'networking': 'briefcase',
  'communication': 'message',
  'phone': 'phone',
  
  // Creative & Hobbies
  'creative': 'palette',
  'art': 'brush',
  'music': 'music',
  'photography': 'camera',
  'writing': 'pencil',
  'crafts': 'scissors-cutting',
  
  // Nature & Outdoors
  'nature': 'pine-tree',
  'outdoors': 'hiking',
  'gardening': 'flower',
  'hiking': 'hiking',
  'sunshine': 'weather-sunny',
  'fresh air': 'air-filter',
  
  // Self-care & Personal
  'selfcare': 'heart',
  'personal': 'human-male-female',
  'grooming': 'human-male-female',
  'sleep': 'sleep',
  'hygiene': 'shower',
  
  // Productivity & Organization
  'organization': 'clipboard-list',
  'planning': 'calendar',
  'productivity': 'check-all',
  'goals': 'target',
  'time': 'clock',
  
  // Recovery Specific
  'recovery': 'medical-bag',
  'sobriety': 'shield-check',
  'support': 'hand-heart',
  'motivation': 'trending-up',
  'progress': 'chart-line',
  'milestone': 'trophy',
  'check-in': 'calendar-check',
  'reflection': 'mirror',
  
  // Default
  'default': 'check-circle'
};

function getIconForTask(title: string, description: string, category: string): string {
  const text = `${title} ${description} ${category}`.toLowerCase();
  
  // Check for specific keywords in order of specificity
  for (const [keyword, icon] of Object.entries(iconMapping)) {
    if (text.includes(keyword)) {
      return icon;
    }
  }
  
  return iconMapping.default;
}

function createTaskPrompt(answers: OnboardingAnswers): string {
  const answersText = Object.entries(answers)
    .filter(([_, value]) => value && value.trim() !== '')
    .map(([key, value]) => `${key.replace(/_/g, ' ')}: ${value}`)
    .join('\n');

  return `You are a recovery-focused AI assistant helping someone in their sobriety journey. Based on their onboarding responses, generate exactly 8 personalized daily tasks that will support their recovery and overall well-being.

User's Recovery Profile:
${answersText}

Please generate 8 tasks that:
1. Are personalized based on their specific triggers, challenges, and preferences
2. Support their sobriety journey and mental health
3. Are realistic and achievable in one day
4. Cover different aspects of recovery (physical, mental, social, spiritual/personal growth)
5. Take into account their stress coping mechanisms and support system
6. Consider their specific challenges and fears
7. Are motivating and aligned with their commitment level

For each task, provide:
- title: A concise, motivating task title (max 5 words)
- description: A clear, specific description of what to do (max 15 words)
- category: One of these categories only: fitness, nutrition, mindfulness, learning, social, creativity, nature, selfcare

Format your response as a JSON array of 8 objects, each with title, description, and category fields. Do not include any other text or formatting.

Example format:
[
  {
    "title": "Morning Meditation",
    "description": "Practice 10 minutes of mindfulness to start the day centered",
    "category": "mindfulness"
  }
]`;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Initialize Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    )

    // Get the current user
    const {
      data: { user },
      error: userError,
    } = await supabaseClient.auth.getUser()

    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }

    // Parse request body
    const { onboardingAnswers } = await req.json()

    if (!onboardingAnswers) {
      return new Response(
        JSON.stringify({ error: 'Onboarding answers are required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }

    // Create prompt for OpenAI
    const prompt = createTaskPrompt(onboardingAnswers)

    // Call OpenAI API
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('OPENAI_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful AI assistant specialized in addiction recovery and mental health support. Always respond with valid JSON only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1500,
        temperature: 0.7,
      }),
    })

    if (!openaiResponse.ok) {
      throw new Error(`OpenAI API error: ${openaiResponse.statusText}`)
    }

    const openaiData = await openaiResponse.json()
    
    // Parse the response
    let generatedTasks: any[]
    try {
      const content = openaiData.choices[0]?.message?.content
      if (!content) {
        throw new Error('No content in OpenAI response')
      }
      
      // Clean the response in case it has markdown formatting
      const cleanContent = content.replace(/```json\n?/, '').replace(/```\n?$/, '').trim()
      generatedTasks = JSON.parse(cleanContent)
    } catch (parseError) {
      console.error('Error parsing OpenAI response:', parseError)
      throw new Error('Failed to parse AI response')
    }

    // Validate and format tasks
    if (!Array.isArray(generatedTasks) || generatedTasks.length !== 8) {
      throw new Error('Invalid number of tasks generated')
    }

    // Format tasks to match the app structure
    const formattedTasks: Task[] = generatedTasks.map((task, index) => {
      if (!task.title || !task.description || !task.category) {
        throw new Error(`Invalid task structure at index ${index}`)
      }

      return {
        id: `ai_generated_${Date.now()}_${index}`,
        title: task.title.trim(),
        description: task.description.trim(),
        category: task.category.toLowerCase().trim(),
        completed: false,
        icon: getIconForTask(task.title, task.description, task.category)
      }
    })

    // Optional: Store tasks in database for analytics/history
    // You can add this later if needed

    return new Response(
      JSON.stringify({ 
        success: true, 
        tasks: formattedTasks,
        generatedAt: new Date().toISOString(),
        userId: user.id
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )

  } catch (error) {
    console.error('Error in generate-tasks function:', error)
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to generate tasks',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
}) 