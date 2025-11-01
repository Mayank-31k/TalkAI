# Video Generation Setup Guide

This guide will help you set up the AI video generation feature using fal.ai's veed.io Fabric 1.0 API.

## Overview

The video generation feature allows authenticated users to:
- Upload portrait images
- Write custom scripts/dialogue
- Select video quality (480p, 720p, 1080p, 4K)
- Generate realistic lip-synced talking videos

## Prerequisites

1. A fal.ai account and API key
2. Supabase authentication already configured
3. Node.js and npm installed

## Step 1: Get Your fal.ai API Key

1. Go to [fal.ai](https://fal.ai) and create an account
2. Navigate to the [Dashboard Keys page](https://fal.ai/dashboard/keys)
3. Create a new API key
4. Copy the API key (you'll need it in the next step)

## Step 2: Configure Environment Variables

1. Open your `.env.local` file (create it if it doesn't exist)
2. Add your fal.ai API key:

```bash
# FAL AI Configuration
FAL_API_KEY=your-fal-api-key-here
```

3. Make sure your Supabase credentials are also configured:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 3: Install Dependencies

The `@fal-ai/client` package should already be installed. If not, run:

```bash
npm install @fal-ai/client --legacy-peer-deps
```

## Step 4: Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Step 5: Access the Video Generator

1. Sign up or log in to your account
2. Click on your profile avatar in the header
3. Select "Generate Video" from the dropdown menu

Or navigate directly to: `http://localhost:3000/dashboard/generate`

## Using the Video Generator

### 1. Upload an Image
- Click the upload area to select an image
- Supported formats: JPG, PNG, WebP
- Maximum file size: 10MB
- Best results with portrait/face images

### 2. Write Your Script
- Enter the text you want the character to say
- The AI will generate lip-synced audio matching your text
- Keep scripts concise for best results (30-60 seconds recommended)

### 3. Select Quality
- **Low (480p)**: Fastest generation, smaller file size
- **Medium (720p)**: Balanced quality and speed (recommended)
- **High (1080p)**: High quality output
- **Ultra (4K)**: Maximum quality, longer generation time

### 4. Generate
- Click "Generate Video" button
- Wait for the AI to process (typically 1-5 minutes)
- The video will appear in the preview player
- Download your video using the download button

## API Endpoints

### POST `/api/generate-video`

Generates a video from an image and script.

**Request Body:**
```json
{
  "image": "data:image/jpeg;base64,...",
  "script": "Hello! Welcome to my video...",
  "quality": "medium"
}
```

**Response:**
```json
{
  "video_url": "https://...",
  "thumbnail_url": "https://...",
  "duration": 15.5
}
```

**Authentication:** Required (Supabase session)

## File Structure

```
app/
├── dashboard/
│   └── generate/
│       ├── page.tsx                    # Server component with auth check
│       └── video-generator-client.tsx  # Client component with UI
└── api/
    └── generate-video/
        └── route.ts                    # API route handler

components/
└── site-header.tsx                     # Updated with Generate Video link
```

## Troubleshooting

### "API configuration error"
- Make sure `FAL_API_KEY` is set in your `.env.local` file
- Restart the development server after adding environment variables

### "Unauthorized" error
- Make sure you're logged in
- Check that Supabase authentication is working correctly

### "Invalid file type" or "File too large"
- Ensure you're uploading an image file (not a video or document)
- Keep image files under 10MB

### Video generation fails
- Check your fal.ai API key is valid and has credits
- Verify the script is not empty
- Try a different image or shorter script

### Video generation takes too long
- Higher quality settings (1080p, 4K) take longer to process
- Try using "Medium (720p)" for faster results
- Complex scripts or images may require more processing time

## Cost Considerations

- Each video generation uses fal.ai credits
- Check your [fal.ai billing dashboard](https://fal.ai/dashboard/billing) for current usage
- Higher resolution videos consume more credits
- Consider implementing usage limits for production

## Next Steps

1. **Add usage tracking**: Track how many videos users generate
2. **Implement quotas**: Limit free users to X videos per month
3. **Add more options**: Voice selection, language options, background music
4. **Video history**: Store generated videos in Supabase storage
5. **Batch processing**: Allow multiple video generation

## Support

For issues related to:
- **fal.ai API**: Check [fal.ai documentation](https://fal.ai/docs)
- **Supabase Auth**: See `README-AUTH.md`
- **Application bugs**: Check the console logs and network tab

## Security Notes

- Never commit your `.env.local` file to version control
- API key is only used server-side (not exposed to client)
- File uploads are validated for type and size
- All requests require authentication

---

**Need help?** Check the troubleshooting section or review the inline code comments.
