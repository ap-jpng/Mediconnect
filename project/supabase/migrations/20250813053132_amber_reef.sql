/*
  # MediConnect Database Schema

  ## Overview
  This migration creates the complete database schema for MediConnect, an AI-powered health information portal.

  ## New Tables
  1. **profiles** - Extended user profile information
     - `id` (uuid, references auth.users)
     - `full_name` (text)
     - `avatar_url` (text, nullable)
     - `language_preference` (text, default 'en')
     - `theme_preference` (text, default 'light')
     - `accessibility_settings` (jsonb)
     - `created_at` (timestamptz)
     - `updated_at` (timestamptz)

  2. **search_history** - User symptom search history
     - `id` (uuid, primary key)
     - `user_id` (uuid, references auth.users)
     - `query` (text)
     - `results` (jsonb)
     - `created_at` (timestamptz)

  3. **articles** - Health articles from verified sources
     - `id` (uuid, primary key)
     - `title` (text)
     - `content` (text)
     - `excerpt` (text)
     - `author` (text)
     - `source` (text)
     - `category` (text)
     - `tags` (text[])
     - `verified` (boolean, default true)
     - `published_at` (timestamptz)
     - `created_at` (timestamptz)
     - `updated_at` (timestamptz)

  4. **first_aid_guides** - Emergency first aid procedures
     - `id` (uuid, primary key)
     - `title` (text)
     - `category` (text)
     - `severity` (text)
     - `description` (text)
     - `steps` (jsonb)
     - `warnings` (text[])
     - `when_to_seek_help` (text)
     - `created_at` (timestamptz)
     - `updated_at` (timestamptz)

  5. **user_bookmarks** - User bookmarked articles
     - `id` (uuid, primary key)
     - `user_id` (uuid, references auth.users)
     - `article_id` (uuid, references articles)
     - `created_at` (timestamptz)

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Users can only access their own data
  - Public read access for articles and first aid guides
  - Proper policies for CRUD operations
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  avatar_url text,
  language_preference text DEFAULT 'en',
  theme_preference text DEFAULT 'light',
  accessibility_settings jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create search_history table
CREATE TABLE IF NOT EXISTS search_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  query text NOT NULL,
  results jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  excerpt text,
  author text,
  source text DEFAULT 'MediConnect',
  category text,
  tags text[] DEFAULT '{}',
  verified boolean DEFAULT true,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create first_aid_guides table
CREATE TABLE IF NOT EXISTS first_aid_guides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  severity text DEFAULT 'medium',
  description text NOT NULL,
  steps jsonb DEFAULT '[]',
  warnings text[] DEFAULT '{}',
  when_to_seek_help text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create user_bookmarks table
CREATE TABLE IF NOT EXISTS user_bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  article_id uuid REFERENCES articles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, article_id)
);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE first_aid_guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_bookmarks ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Search history policies
CREATE POLICY "Users can view own search history" ON search_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own search history" ON search_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own search history" ON search_history
  FOR DELETE USING (auth.uid() = user_id);

-- Articles policies (public read access)
CREATE POLICY "Anyone can view articles" ON articles
  FOR SELECT USING (verified = true);

-- First aid guides policies (public read access)
CREATE POLICY "Anyone can view first aid guides" ON first_aid_guides
  FOR SELECT USING (true);

-- User bookmarks policies
CREATE POLICY "Users can view own bookmarks" ON user_bookmarks
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookmarks" ON user_bookmarks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookmarks" ON user_bookmarks
  FOR DELETE USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_search_history_user_id ON search_history(user_id);
CREATE INDEX IF NOT EXISTS idx_search_history_created_at ON search_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);
CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_verified ON articles(verified);
CREATE INDEX IF NOT EXISTS idx_first_aid_guides_category ON first_aid_guides(category);
CREATE INDEX IF NOT EXISTS idx_first_aid_guides_severity ON first_aid_guides(severity);
CREATE INDEX IF NOT EXISTS idx_user_bookmarks_user_id ON user_bookmarks(user_id);

-- Function to handle profile creation on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', '')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create profile on user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add update triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON articles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_first_aid_guides_updated_at BEFORE UPDATE ON first_aid_guides
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();