/*
  # Create chat messages table

  1. New Tables
    - `chat_messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `user_id` (uuid) - References auth.users, the user who sent/received the message
      - `message` (text) - The message content
      - `is_user` (boolean) - Whether the message is from the user (true) or AI (false)
      - `created_at` (timestamptz) - Timestamp when the message was created
      - `session_id` (uuid) - Groups messages into chat sessions

  2. Security
    - Enable RLS on `chat_messages` table
    - Add policy for authenticated users to read their own chat messages
    - Add policy for authenticated users to insert their own chat messages
    - Add policy for authenticated users to delete their own chat messages

  3. Indexes
    - Add index on user_id for faster queries
    - Add index on session_id for faster session queries
*/

CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  message text NOT NULL,
  is_user boolean NOT NULL DEFAULT true,
  session_id uuid NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own chat messages"
  ON chat_messages
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat messages"
  ON chat_messages
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own chat messages"
  ON chat_messages
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_chat_messages_user_id ON chat_messages(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON chat_messages(session_id);