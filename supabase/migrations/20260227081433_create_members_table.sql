/*
  # Create Members Table for FitAI Gym

  1. New Tables
    - `members`
      - `id` (uuid, primary key) - Unique identifier for each member
      - `user_id` (uuid, foreign key) - Links to auth.users for authenticated members
      - `name` (text) - Full name of the member
      - `email` (text) - Email address
      - `phone` (text) - Phone number
      - `age` (integer) - Age of the member
      - `height` (numeric) - Height in centimeters
      - `weight` (numeric) - Weight in kilograms
      - `goal` (text) - Fitness goal (Weight Loss, Muscle Gain, General Fitness)
      - `plan` (text) - Selected plan (Basic, Pro, Elite)
      - `created_at` (timestamptz) - Timestamp when member joined

  2. Security
    - Enable RLS on `members` table
    - Add policy for authenticated users to read their own data
    - Add policy for authenticated users to insert their own data
    - Add policy for authenticated users to update their own data
*/

CREATE TABLE IF NOT EXISTS members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  age integer NOT NULL,
  height numeric NOT NULL,
  weight numeric NOT NULL,
  goal text NOT NULL,
  plan text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own member data"
  ON members FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own member data"
  ON members FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own member data"
  ON members FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own member data"
  ON members FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);