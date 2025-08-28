# 🚀 Supabase Setup Guide for LocaleSeek

## 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Create a new project
3. Wait for setup to complete (2-3 minutes)

## 2. Get Your Credentials
1. Go to **Settings** → **API**
2. Copy **Project URL** and **anon/public key**
3. Add them to your `.env` file

## 3. Set Up Database Tables

### Step 1: Go to SQL Editor
1. In your Supabase dashboard, click **SQL Editor** (left sidebar)
2. Click **New Query**

### Step 2: Create Users Table
Copy and paste this SQL:

```sql
-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone_number TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- IMPORTANT: Allow profile creation during signup
CREATE POLICY "Allow profile creation" ON users
  FOR INSERT WITH CHECK (true);
```

### Step 3: Create Rooms Table
Copy and paste this SQL:

```sql
-- Create rooms table
CREATE TABLE IF NOT EXISTS rooms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  location TEXT NOT NULL,
  room_type TEXT NOT NULL CHECK (room_type IN ('PG', 'Shared Flat', 'Private Room', 'Hostel')),
  amenities TEXT[] NOT NULL DEFAULT '{}',
  images TEXT[] NOT NULL DEFAULT '{}',
  owner_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  contact_number TEXT NOT NULL,
  available_from DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_available BOOLEAN DEFAULT true,
  area TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  gender_preference TEXT CHECK (gender_preference IN ('Male', 'Female', 'Any')),
  deposit_amount DECIMAL(10,2),
  monthly_rent DECIMAL(10,2) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can view available rooms" ON rooms
  FOR SELECT USING (is_available = true);

CREATE POLICY "Users can view their own rooms" ON rooms
  FOR SELECT USING (auth.uid() = owner_id);

CREATE POLICY "Users can insert their own rooms" ON rooms
  FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own rooms" ON rooms
  FOR UPDATE USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete their own rooms" ON rooms
  FOR DELETE USING (auth.uid() = owner_id);
```

### Step 4: Create Indexes
```sql
-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_rooms_location ON rooms(city, area);
CREATE INDEX IF NOT EXISTS idx_rooms_type ON rooms(room_type);
CREATE INDEX IF NOT EXISTS idx_rooms_price ON rooms(monthly_rent);
CREATE INDEX IF NOT EXISTS idx_rooms_available ON rooms(is_available);
CREATE INDEX IF NOT EXISTS idx_rooms_created ON rooms(created_at);
CREATE INDEX IF NOT EXISTS idx_rooms_owner ON rooms(owner_id);
```

## 4. Enable Email Authentication
1. Go to **Authentication** → **Settings**
2. **IMPORTANT**: Set **"Enable email confirmations"** to **OFF** for testing
3. **IMPORTANT**: Set **"Enable sign up"** to **ON**
4. **IMPORTANT**: Set **"Enable sign in"** to **ON**
5. Save changes

**Note**: For development/testing, it's easier to disable email confirmations. You can enable them later for production.

## 5. Test the Setup
1. Restart your development server: `npm run dev`
2. Try to sign up with a new account
3. Check your email for verification
4. Sign in and test room creation

## 6. Troubleshooting

### Common Issues:
- **400 Error**: Usually means table doesn't exist or schema mismatch
- **403 Error**: Row Level Security policies not set up correctly
- **Connection Error**: Check your environment variables

### Check Database:
1. Go to **Table Editor** in Supabase
2. Verify `users` and `rooms` tables exist
3. Check table structure matches the schema above

### Check Policies:
1. Go to **Authentication** → **Policies**
2. Verify RLS is enabled on both tables
3. Check that policies are created correctly

## 7. Environment Variables
Make sure your `.env` file has:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## 8. Test Data
After setup, you can insert test data:
```sql
INSERT INTO rooms (
  title, description, price, location, room_type, 
  amenities, owner_id, contact_number, available_from,
  area, city, state, pincode, monthly_rent
) VALUES (
  'Test Room', 'A test room description', 10000, 'Test Location',
  'PG', ARRAY['WiFi', 'AC'], 
  (SELECT id FROM users LIMIT 1), '1234567890', '2024-01-01',
  'Test Area', 'Test City', 'Test State', '123456', 10000
);
```

## 9. Quick Database Check
Run this SQL to verify your tables are set up correctly:

```sql
-- Check if tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' AND table_name IN ('users', 'rooms');

-- Check table structure
\d users;
\d rooms;

-- Check RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename IN ('users', 'rooms');

-- Check if you have any data
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM rooms;
```

## Need Help?
- Check browser console for detailed error messages
- Verify all SQL commands executed successfully
- Ensure environment variables are correct
- Restart your development server after changes
