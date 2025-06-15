# Generate Tasks Edge Function

This Supabase Edge Function generates personalized daily tasks for users based on their onboarding answers using OpenAI GPT-4o-mini.

## Setup

### 1. Environment Variables

Set these environment variables in your Supabase project:

```bash
# In Supabase Dashboard > Project Settings > Edge Functions
OPENAI_API_KEY=your_openai_api_key_here
```

### 2. Deploy the Function

```bash
# Deploy to Supabase
supabase functions deploy generate-tasks

# Or deploy with environment variables
supabase functions deploy generate-tasks --env-file .env
```

### 3. Test the Function

```bash
# Test locally
supabase functions serve

# Test deployed function
curl -X POST 'https://your-project-ref.supabase.co/functions/v1/generate-tasks' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "onboardingAnswers": {
      "motivation": "health",
      "drinking_frequency": "daily",
      "triggers": "stress",
      "biggest_challenge": "withdrawal",
      "support_system": "very_supportive",
      "stress_coping": "exercise",
      "commitment_level": "100_committed"
    }
  }'
```

## How It Works

1. **Input**: Takes user's onboarding answers as JSON
2. **Processing**: Creates a personalized prompt for OpenAI GPT-4o-mini
3. **AI Generation**: OpenAI generates 8 recovery-focused daily tasks
4. **Formatting**: Converts AI response to app-compatible task format
5. **Output**: Returns formatted tasks with proper icons and categories

## Task Structure

Each generated task includes:
- `id`: Unique identifier
- `title`: Short, motivating task title (max 5 words)
- `description`: Clear task description (max 15 words)
- `category`: One of: fitness, nutrition, mindfulness, learning, social, creativity, nature, selfcare
- `completed`: Boolean (defaults to false)
- `icon`: MaterialCommunityIcons icon name

## Error Handling

The function includes:
- Input validation
- OpenAI API error handling
- Response parsing and validation
- Fallback error responses
- CORS headers for web clients

## Categories Supported

- **fitness**: Physical activities and exercise
- **nutrition**: Healthy eating and hydration
- **mindfulness**: Meditation, breathing, stress relief
- **learning**: Education, skills, reading
- **social**: Relationships, community, support
- **creativity**: Art, music, writing, expression
- **nature**: Outdoor activities, fresh air
- **selfcare**: Personal wellness, grooming, rest 