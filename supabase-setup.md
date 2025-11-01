# Supabase Setup Guide

This guide will help you set up Supabase authentication and database for your Next.js application.

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Fill in the project details:
   - **Name**: Your project name
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose the closest region to your users
5. Click "Create new project" and wait for it to initialize (takes ~2 minutes)

## 2. Get Your API Credentials

1. In your Supabase project dashboard, go to **Settings** (gear icon in sidebar)
2. Click on **API** in the settings menu
3. You'll see two important values:
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...` (long string)

## 3. Configure Environment Variables

1. Open the `.env.local` file in your project root
2. Replace the placeholder values with your actual credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

3. **IMPORTANT**: Restart your development server after updating `.env.local`:
   - Stop the current server (Ctrl+C)
   - Run `npm run dev` again

## 4. Enable Email Authentication

1. In Supabase dashboard, go to **Authentication** > **Providers**
2. Make sure **Email** is enabled (it should be by default)
3. Configure email templates if needed under **Authentication** > **Email Templates**

## 5. (Optional) Enable Google OAuth

1. Go to **Authentication** > **Providers**
2. Find **Google** and click to configure
3. Follow the instructions to set up Google OAuth:
   - Create a Google Cloud project
   - Enable Google+ API
   - Create OAuth credentials
   - Add authorized redirect URIs: `https://your-project-id.supabase.co/auth/v1/callback`
4. Paste your Google Client ID and Client Secret in Supabase
5. Save the configuration

## 6. Set Up Database Tables (Example)

Here's an example schema for a user profiles table. Run this in the **SQL Editor** in Supabase:

```sql
-- Create a profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table profiles enable row level security;

-- Create policies
create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create a function to handle new user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Create a trigger to automatically create profile on signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

## 7. Test Your Setup

1. Make sure your dev server is running: `npm run dev`
2. Navigate to `http://localhost:3000/signup`
3. Create a test account
4. Check your email for verification (if email confirmation is enabled)
5. Try logging in at `http://localhost:3000/login`
6. Access the dashboard at `http://localhost:3000/dashboard`

## 8. Additional Database Examples

### Example: Create a "posts" table

```sql
create table posts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  content text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table posts enable row level security;

create policy "Users can view their own posts."
  on posts for select
  using ( auth.uid() = user_id );

create policy "Users can create their own posts."
  on posts for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own posts."
  on posts for update
  using ( auth.uid() = user_id );

create policy "Users can delete their own posts."
  on posts for delete
  using ( auth.uid() = user_id );
```

## 9. Using the Database in Your App

### Fetching Data (Client Component)

```typescript
'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function MyComponent() {
  const [posts, setPosts] = useState([])
  const supabase = createClient()

  useEffect(() => {
    async function fetchPosts() {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (data) setPosts(data)
    }
    
    fetchPosts()
  }, [])

  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  )
}
```

### Fetching Data (Server Component)

```typescript
import { createClient } from '@/lib/supabase/server'

export default async function PostsPage() {
  const supabase = await createClient()
  
  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      {posts?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  )
}
```

### Inserting Data

```typescript
const { data, error } = await supabase
  .from('posts')
  .insert([
    { title: 'My Post', content: 'Hello World', user_id: user.id }
  ])
  .select()
```

### Updating Data

```typescript
const { data, error } = await supabase
  .from('posts')
  .update({ title: 'Updated Title' })
  .eq('id', postId)
  .select()
```

### Deleting Data

```typescript
const { error } = await supabase
  .from('posts')
  .delete()
  .eq('id', postId)
```

## 10. Real-time Subscriptions

```typescript
'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export function RealtimeComponent() {
  const supabase = createClient()

  useEffect(() => {
    const channel = supabase
      .channel('posts-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'posts' },
        (payload) => {
          console.log('Change received!', payload)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  return <div>Listening for changes...</div>
}
```

## Troubleshooting

### "Invalid supabaseUrl" Error
- Make sure you've added your credentials to `.env.local`
- Restart your dev server after updating environment variables
- Check that the URL starts with `https://` and ends with `.supabase.co`

### Authentication Not Working
- Verify email confirmation settings in Supabase dashboard
- Check that redirect URLs are configured correctly
- Make sure cookies are enabled in your browser

### Database Queries Failing
- Check Row Level Security policies
- Verify the user is authenticated
- Check the Supabase logs in the dashboard

## Next Steps

- Explore [Supabase Documentation](https://supabase.com/docs)
- Learn about [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- Set up [Storage](https://supabase.com/docs/guides/storage) for file uploads
- Configure [Edge Functions](https://supabase.com/docs/guides/functions) for serverless logic