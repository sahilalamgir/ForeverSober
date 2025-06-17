# Delete Account Edge Function Deployment

## Prerequisites
1. Install Supabase CLI: `npm install -g supabase`
2. Login to Supabase: `supabase login`
3. Link your project: `supabase link --project-ref YOUR_PROJECT_REF`

## Deploy the Function
```bash
# Deploy the delete-account function
supabase functions deploy delete-account

# Or deploy all functions
supabase functions deploy
```

## Environment Variables
The function requires these environment variables (automatically available in Supabase Edge Functions):
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Your Supabase anon key  
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key (for admin operations)

## Testing the Function
```bash
# Test locally
supabase functions serve delete-account

# Test with curl (replace with your actual tokens)
curl -X POST 'http://localhost:54321/functions/v1/delete-account' \
  -H 'Authorization: Bearer YOUR_USER_ACCESS_TOKEN' \
  -H 'Content-Type: application/json'
```

## Security Notes
- The function verifies user authentication before deletion
- Uses service role key for admin operations (user deletion)
- Includes proper CORS headers
- Logs all operations for debugging

## Database Cleanup
When you have database tables, uncomment and modify the cleanup section in the function to delete user data from your custom tables before deleting the auth account.

Example tables you might need to clean up:
- `user_profiles`
- `journal_entries`
- `user_tasks` 
- `user_settings`
- `sobriety_records` 