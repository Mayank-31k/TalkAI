# Database Setup Instructions

## How to Apply the Video History Migration

You need to run the SQL migration in your Supabase dashboard to create the video history table.

### Steps:

1. Go to your Supabase project dashboard at https://app.supabase.com
2. Select your project
3. Navigate to the **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy and paste the contents of `migrations/001_create_video_history_table.sql`
6. Click **Run** to execute the migration

### What This Migration Creates:

- **video_history table**: Stores all generated videos with the following fields:
  - `id`: Unique identifier for each video
  - `user_id`: Links to the authenticated user
  - `video_url`: URL of the generated video
  - `thumbnail_url`: URL of the video thumbnail
  - `script`: The text script used for generation
  - `image_url`: URL of the uploaded image
  - `status`: Current status (processing, completed, failed)
  - `duration`: Video length in seconds
  - `created_at`: Timestamp when record was created
  - `updated_at`: Timestamp when record was last updated
  - `metadata`: JSON field for additional settings

- **Row Level Security (RLS)**: Automatically enabled to ensure users can only see their own videos
- **Indexes**: Added for better query performance
- **Trigger**: Automatically updates the `updated_at` timestamp

### Email Configuration for Password Reset

To enable password reset emails, you need to configure email templates in Supabase:

1. Go to **Authentication** > **Email Templates** in your Supabase dashboard
2. Find the **Reset Password** template
3. Customize the email subject and body as needed
4. The reset link will automatically use the `redirectTo` URL configured in the code (`/reset-password`)

### Environment Variables

Make sure your `.env.local` file has the following Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
