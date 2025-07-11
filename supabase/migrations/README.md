# Database Migrations

This directory contains SQL migration files for the SOBR app database schema.

## Migration Files

### 000_create_subscriptions_table.sql
Creates the `subscriptions` table to track user subscription status.

**Features:**
- Tracks subscription status (active, inactive, cancelled, past_due, trialing)
- Links to external subscription IDs from Superwall/App Store/Play Store
- Includes start/end dates and plan information
- RLS policies for security
- Automatic timestamp updates

**Required for:** AI task generation subscription checks

### 001_create_task_generations_table.sql
Creates the `task_generations` table for rate limiting AI task generation.

**Features:**
- Tracks when users generate AI tasks
- Enables 3-per-24-hour rate limiting
- Includes task count and timestamps
- RLS policies for security
- Efficient indexing for queries

**Required for:** AI task generation rate limiting

## Running Migrations

To apply these migrations to your Supabase database:

1. **Via Supabase Dashboard:**
   - Navigate to the SQL Editor in your Supabase project
   - Copy and paste each migration file content
   - Execute in order (000, then 001)

2. **Via Supabase CLI:**
   ```bash
   supabase db reset
   # or apply specific migrations
   supabase db migrate
   ```

## Environment Variables

Make sure the following environment variables are set in your Supabase Edge Functions:

- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (for admin operations)
- `OPENAI_API_KEY` - OpenAI API key for task generation

## Edge Function Updates

The `generate-tasks` edge function now includes:

1. **Subscription Checking:**
   - Validates active subscription before generating tasks
   - Returns 403 error if no active subscription found

2. **Rate Limiting:**
   - Tracks generation attempts in `task_generations` table
   - Limits users to 3 generations per 24-hour period
   - Returns 429 error when limit exceeded

3. **Enhanced Error Handling:**
   - Specific error messages for subscription and rate limit issues
   - Client-side error type detection for better UX

## Testing

To test the new features:

1. **Subscription Check:**
   - Try generating tasks without an active subscription
   - Should receive subscription required error

2. **Rate Limiting:**
   - Generate tasks 3 times in quick succession
   - Fourth attempt should be rate limited

3. **Error Handling:**
   - Verify appropriate error messages are shown
   - Test fallback to standard tasks works correctly 