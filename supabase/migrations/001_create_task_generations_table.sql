-- Create task_generations table for rate limiting
CREATE TABLE task_generations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tasks_generated INTEGER NOT NULL DEFAULT 8,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Add index for efficient querying by user_id and created_at
CREATE INDEX idx_task_generations_user_created ON task_generations(user_id, created_at);

-- Add RLS (Row Level Security) policies
ALTER TABLE task_generations ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own task generation records
CREATE POLICY "Users can view own task generations" ON task_generations
  FOR SELECT USING (auth.uid() = user_id);

-- Policy: Service role can insert records (for the edge function)
CREATE POLICY "Service role can insert task generations" ON task_generations
  FOR INSERT WITH CHECK (true);

-- Policy: Service role can select records (for rate limiting checks)
CREATE POLICY "Service role can select task generations" ON task_generations
  FOR SELECT USING (true); 