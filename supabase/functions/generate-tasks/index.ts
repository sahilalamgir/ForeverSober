import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type'
};
const iconMapping = {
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
function getIconForTask(title, description, category) {
  const text = `${title} ${description} ${category}`.toLowerCase();
  // Check for specific keywords in order of specificity
  for (const [keyword, icon] of Object.entries(iconMapping)){
    if (text.includes(keyword)) {
      return icon;
    }
  }
  return iconMapping.default;
}
function createTaskPrompt(answers) {
  // Process onboarding data more comprehensively
  const personalInfo = [];
  const drinkingInfo = [];
  const goalsMotivation = [];
  const supportExperience = [];
  const preferences = [];

  // Group data by categories for better AI understanding
  if (answers.gender) personalInfo.push(`Gender: ${answers.gender}`);
  if (answers.age) personalInfo.push(`Age: ${answers.age}`);
  if (answers.relationshipStatus) personalInfo.push(`Relationship Status: ${answers.relationshipStatus}`);

  if (answers.drinksPerWeek) drinkingInfo.push(`Drinks per Week: ${answers.drinksPerWeek}`);
  if (answers.costPerDrink) drinkingInfo.push(`Cost per Drink: $${answers.costPerDrink}`);
  if (answers.drinkingFrequency) drinkingInfo.push(`Drinking Frequency: ${answers.drinkingFrequency}`);
  if (answers.drinkingTriggers) drinkingInfo.push(`Drinking Triggers: ${answers.drinkingTriggers}`);
  if (answers.experience) drinkingInfo.push(`Drinking Experience: ${answers.experience}`);

  if (answers.motivations) goalsMotivation.push(`Motivations for Sobriety: ${answers.motivations}`);
  if (answers.concerns) goalsMotivation.push(`Concerns About Quitting: ${answers.concerns}`);
  if (answers.timeframe) goalsMotivation.push(`Recovery Timeframe Goal: ${answers.timeframe}`);

  if (answers.previousAttempts) supportExperience.push(`Previous Quit Attempts: ${answers.previousAttempts}`);
  if (answers.coping) supportExperience.push(`Coping Strategies: ${answers.coping}`);
  if (answers.support) supportExperience.push(`Support System: ${answers.support}`);
  if (answers.challenges) supportExperience.push(`Recovery Challenges: ${answers.challenges}`);

  if (answers.preferences) preferences.push(`Living Environment: ${answers.preferences}`);
  if (answers.interests) preferences.push(`Interests & Hobbies: ${answers.interests}`);

  // Legacy support for existing onboarding answer format
  Object.entries(answers).forEach(([key, value]) => {
    if (value && typeof value === 'string' && value.trim() !== '') {
      const legacyKey = key.replace(/_/g, ' ');
      if (!personalInfo.some(item => item.includes(legacyKey)) && 
          !drinkingInfo.some(item => item.includes(legacyKey)) &&
          !goalsMotivation.some(item => item.includes(legacyKey)) &&
          !supportExperience.some(item => item.includes(legacyKey)) &&
          !preferences.some(item => item.includes(legacyKey))) {
        preferences.push(`${legacyKey}: ${value}`);
      }
    }
  });

  let userProfile = "User's Recovery Profile:\n\n";
  if (personalInfo.length > 0) userProfile += `Personal Information:\n${personalInfo.join('\n')}\n\n`;
  if (drinkingInfo.length > 0) userProfile += `Drinking History:\n${drinkingInfo.join('\n')}\n\n`;
  if (goalsMotivation.length > 0) userProfile += `Goals & Motivation:\n${goalsMotivation.join('\n')}\n\n`;
  if (supportExperience.length > 0) userProfile += `Support & Experience:\n${supportExperience.join('\n')}\n\n`;
  if (preferences.length > 0) userProfile += `Preferences & Interests:\n${preferences.join('\n')}\n\n`;

  return `You are a recovery-focused AI assistant helping someone in their sobriety journey. Based on their comprehensive onboarding responses, generate exactly 8 personalized daily tasks that will support their recovery and overall well-being.

${userProfile}

Please generate 8 tasks that:
1. Are deeply personalized based on their specific triggers, challenges, preferences, and interests
2. Support their sobriety journey and mental health recovery
3. Are realistic and achievable in one day
4. Cover different aspects of recovery (physical, mental, social, creative, spiritual/personal growth)
5. Take into account their coping strategies, support system, and previous experiences
6. Consider their specific concerns, fears, and motivations
7. Are motivating and aligned with their personal interests and lifestyle
8. Incorporate their hobbies and preferred activities when possible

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
    // Initialize Supabase client with service role for admin operations
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Initialize client for user operations
    const supabaseUser = createClient(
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
    } = await supabaseUser.auth.getUser()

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
    // Create prompt for Gemini
    const prompt = createTaskPrompt(onboardingAnswers);
    // Call Gemini API
    const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${Deno.env.get('GEMINI_API_KEY')}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are a helpful AI assistant specialized in addiction recovery and mental health support. Always respond with valid JSON only.\n\n${prompt}`
              }
            ]
          }
        ],
        generationConfig: {
          maxOutputTokens: 1500,
          temperature: 0.7
        }
      })
    });
    if (!geminiResponse.ok) {
      throw new Error(`Gemini API error: ${geminiResponse.statusText}`);
    }
    const geminiData = await geminiResponse.json();
    // Parse the response
    let generatedTasks;
    try {
      const content = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!content) {
        throw new Error('No content in Gemini response');
      }
      // Clean the response in case it has markdown formatting
      const cleanContent = content.replace(/```json\n?/, '').replace(/```\n?$/, '').trim();
      generatedTasks = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error('Error parsing Gemini response:', parseError);
      throw new Error('Failed to parse AI response');
    }
    // Validate and format tasks
    if (!Array.isArray(generatedTasks) || generatedTasks.length !== 8) {
      throw new Error('Invalid number of tasks generated');
    }
    // Format tasks to match the app structure
    const formattedTasks = generatedTasks.map((task, index)=>{
      if (!task.title || !task.description || !task.category) {
        throw new Error(`Invalid task structure at index ${index}`);
      }
      return {
        id: `ai_generated_${Date.now()}_${index}`,
        title: task.title.trim(),
        description: task.description.trim(),
        category: task.category.toLowerCase().trim(),
        completed: false,
        icon: getIconForTask(task.title, task.description, task.category)
      };
    });

    return new Response(
      JSON.stringify({ 
        success: true, 
        tasks: formattedTasks,
        generatedAt: new Date().toISOString(),
        userId: user.id,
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
