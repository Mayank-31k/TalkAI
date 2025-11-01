# Authentication Setup - Quick Start

This project now includes Supabase authentication! Follow these steps to get started.

## 🚀 Quick Setup (5 minutes)

### Step 1: Get Supabase Credentials

1. Go to [https://supabase.com](https://supabase.com) and create a free account
2. Create a new project (takes ~2 minutes to initialize)
3. Go to **Settings** → **API** in your project dashboard
4. Copy these two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

### Step 2: Configure Your App

1. Open the `.env.local` file in your project root
2. Replace the placeholder values with your actual credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 3: Restart Your Dev Server

**IMPORTANT**: You must restart the server for environment variables to take effect!

```bash
# Stop the current server (Ctrl+C or Cmd+C)
# Then start it again:
npm run dev
```

### Step 4: Test It Out!

1. Visit `http://localhost:3000/signup` to create an account
2. Visit `http://localhost:3000/login` to sign in
3. Visit `http://localhost:3000/dashboard` to see your protected dashboard

## 📁 What Was Added

### New Files Created:

- **Authentication Pages**:
  - `/app/login/page.tsx` - Login page with email/password and Google OAuth
  - `/app/signup/page.tsx` - Signup page with email/password and Google OAuth
  - `/app/dashboard/page.tsx` - Protected dashboard (requires login)
  - `/app/dashboard/dashboard-client.tsx` - Dashboard UI component
  - `/app/auth/callback/route.ts` - OAuth callback handler

- **Supabase Configuration**:
  - `/lib/supabase/client.ts` - Client-side Supabase client
  - `/lib/supabase/server.ts` - Server-side Supabase client
  - `/middleware.ts` - Route protection middleware

- **Utilities**:
  - `/hooks/use-auth.ts` - Custom React hook for authentication state
  - `.env.local` - Environment variables (add your credentials here!)
  - `.env.local.example` - Template for environment variables

- **Documentation**:
  - `supabase-setup.md` - Comprehensive setup guide with database examples
  - `README-AUTH.md` - This quick start guide

### Modified Files:

- `components/site-header.tsx` - Now shows login/logout buttons and user avatar

## 🎯 Features Included

✅ **Email/Password Authentication**
- Sign up with email and password
- Email verification (configurable in Supabase)
- Secure password handling

✅ **Google OAuth** (optional)
- One-click sign in with Google
- Automatic profile creation

✅ **Protected Routes**
- Dashboard only accessible when logged in
- Automatic redirects for unauthorized access
- Middleware-based route protection

✅ **User Profile**
- Display user information
- Avatar support
- Account creation date
- Email verification status

✅ **Session Management**
- Automatic session refresh
- Persistent login across page reloads
- Secure cookie-based sessions

## 🔐 Security Features

- Row Level Security (RLS) ready
- Secure server-side authentication
- HTTP-only cookies for session storage
- CSRF protection via Supabase
- Environment variable protection

## 📚 Next Steps

### Enable Google OAuth (Optional)

1. Go to **Authentication** → **Providers** in Supabase
2. Enable Google provider
3. Follow the setup instructions
4. Add your Google OAuth credentials

### Set Up Database Tables

See `supabase-setup.md` for:
- Creating user profiles table
- Setting up Row Level Security
- Example database schemas
- Real-time subscriptions

### Customize the UI

- Modify `/app/dashboard/dashboard-client.tsx` for your dashboard
- Update `/app/login/page.tsx` and `/app/signup/page.tsx` for auth pages
- Customize `components/site-header.tsx` for navigation

## 🐛 Troubleshooting

### "Invalid supabaseUrl" Error

**Problem**: You see this error in the console or when accessing pages.

**Solution**: 
1. Make sure you've added your Supabase credentials to `.env.local`
2. **Restart your dev server** (this is crucial!)
3. Verify the URL starts with `https://` and ends with `.supabase.co`

### Can't Sign Up or Login

**Problem**: Authentication requests fail.

**Solution**:
1. Check that your Supabase project is active
2. Verify your API keys are correct
3. Check Supabase dashboard logs for errors
4. Ensure email provider is enabled in Supabase

### Redirects Not Working

**Problem**: After login, you're not redirected properly.

**Solution**:
1. Check middleware configuration in `middleware.ts`
2. Verify callback URL in Supabase settings
3. Clear browser cookies and try again

## 📖 Documentation

- **Full Setup Guide**: See `supabase-setup.md`
- **Supabase Docs**: [https://supabase.com/docs](https://supabase.com/docs)
- **Next.js Auth Guide**: [https://supabase.com/docs/guides/auth/server-side/nextjs](https://supabase.com/docs/guides/auth/server-side/nextjs)

## 💡 Tips

1. **Always restart your dev server** after changing `.env.local`
2. Use the Supabase dashboard to monitor authentication events
3. Check the SQL Editor in Supabase to create database tables
4. Enable email templates in Supabase for better user experience
5. Set up Row Level Security policies for database security

## 🎉 You're All Set!

Your app now has:
- ✅ User authentication
- ✅ Protected routes
- ✅ User dashboard
- ✅ Session management
- ✅ OAuth support (Google)

Start building your authenticated features! 🚀