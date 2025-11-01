# Google Sign-In Setup Guide

Your app already has Google Sign-In code implemented. You just need to configure it in Supabase and Google Cloud Console.

## Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. If prompted, configure the OAuth consent screen first:
   - Choose **External** user type
   - Fill in App name, User support email, and Developer contact
   - Add scopes: `email` and `profile`
   - Add test users if needed
   - Save and continue

6. Create OAuth client ID:
   - Application type: **Web application**
   - Name: Your app name (e.g., "My Video App")
   - **Authorized JavaScript origins**: (Leave blank for now)
   - **Authorized redirect URIs**: Add your Supabase callback URL:
     ```
     https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
     ```

     To find your project ref:
     - Go to your Supabase project
     - Look at the URL or Project Settings
     - It looks like: `https://abcdefghijklmnop.supabase.co`

7. Click **Create**
8. Copy the **Client ID** and **Client Secret** (you'll need these for Step 2)

## Step 2: Configure Supabase

1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Navigate to **Authentication** > **Providers**
4. Find **Google** in the list
5. Toggle it to **Enabled**
6. Paste your Google **Client ID** and **Client Secret**
7. Click **Save**

## Step 3: Update Google OAuth Redirect URIs (if needed for local development)

If you want to test locally, add this to your Google Cloud Console redirect URIs:
```
http://localhost:54321/auth/v1/callback
```

## Step 4: Test the Integration

1. Go to your login page: `http://localhost:3000/login`
2. Click the **Google** button
3. You should be redirected to Google's sign-in page
4. After signing in, you'll be redirected back to your dashboard

## Troubleshooting

### Error: "redirect_uri_mismatch"
- Make sure the redirect URI in Google Cloud Console exactly matches your Supabase callback URL
- Don't include any trailing slashes
- The format should be: `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`

### Error: "Access blocked: This app's request is invalid"
- Make sure you've configured the OAuth consent screen
- Add your email as a test user if the app is in testing mode
- Make sure you've added the required scopes (email, profile)

### Users redirected but not logged in
- Check your callback handler at `app/auth/callback/route.ts`
- Make sure your Supabase environment variables are correct in `.env.local`:
  ```
  NEXT_PUBLIC_SUPABASE_URL=your-project-url
  NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
  ```

## Production Deployment

When deploying to production (e.g., Vercel, Netlify):

1. Add your production domain to Google Cloud Console redirect URIs:
   ```
   https://yourdomain.com/auth/callback
   ```

2. Update Supabase redirect URLs:
   - Go to **Authentication** > **URL Configuration**
   - Add your production URL to **Site URL**
   - Add to **Redirect URLs**: `https://yourdomain.com/**`

## Additional Features Already Implemented

Your app already supports:
- ✅ Email/Password login
- ✅ Google OAuth login (needs configuration)
- ✅ Forgot password flow
- ✅ Email verification
- ✅ Automatic redirect to dashboard after login

## Need Help?

If you encounter issues:
1. Check the browser console for error messages
2. Check Supabase logs: **Project** > **Logs** > **Auth Logs**
3. Verify all redirect URIs match exactly
4. Make sure OAuth consent screen is properly configured
