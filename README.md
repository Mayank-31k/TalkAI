# AI Talking Video Generator

A modern web application that transforms static images into realistic talking videos using AI. Users can upload portrait images, write custom scripts, and generate lip-synced videos with natural speech.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?style=flat&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-green?style=flat&logo=supabase)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat)

## ✨ Features

### 🎬 Video Generation
- **AI-Powered Video Creation**: Transform static portraits into realistic talking videos
- **Custom Scripts**: Write your own dialogue and scripts
- **Quality Options**: Choose from 480p, 720p, 1080p, or 4K output
- **Lip-Sync Technology**: Automatic lip synchronization with generated speech
- **Image Upload**: Support for JPG, PNG, WebP (max 10MB)
- **Video Download**: Download generated videos directly

### 🔐 Authentication & Security
- **Email/Password Authentication**: Secure signup and login
- **Google OAuth Integration**: One-click sign in with Google
- **Password Recovery**: Forgot password functionality with email reset
- **Email Verification**: Optional email confirmation (configurable)
- **Protected Routes**: Automatic redirection for unauthorized access
- **Session Management**: Persistent login across browser sessions
- **Row Level Security**: Database-level access control

### 👤 User Management
- **User Dashboard**: Personalized dashboard for authenticated users
- **Profile Management**: Update name, avatar, and account details
- **Video History**: Track all previously generated videos
- **Account Security**: Change password via email reset

### 💰 Pricing & Plans
- **Pricing Page**: Clear pricing tiers and features
- **Upgrade Prompts**: Dialog notifications for premium features
- **Plan Comparison**: Starter, Creator, and Studio tiers

### 🎨 Landing Page
- **Hero Section**: Eye-catching homepage with call-to-action
- **Feature Grid**: Showcase key features and benefits
- **Editor Showcase**: Visual demonstrations
- **Use Cases**: Real-world application examples
- **Testimonials**: Social proof and user reviews
- **FAQ Section**: Common questions answered
- **Responsive Design**: Mobile-friendly across all devices

## 🛠️ Tech Stack

### Frontend
- **[Next.js 14+](https://nextjs.org/)** - React framework with App Router
- **[React 18+](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Re-usable component library
- **[Lucide Icons](https://lucide.dev/)** - Beautiful icon set
- **[Sonner](https://sonner.emilkowal.ski/)** - Toast notifications

### Backend & Services
- **[Supabase](https://supabase.com/)** - Authentication & PostgreSQL database
- **[fal.ai](https://fal.ai/)** - AI video generation API
- **[Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)** - Serverless functions

### Development Tools
- **[ESLint](https://eslint.org/)** - Code linting
- **[PostCSS](https://postcss.org/)** - CSS processing
- **npm** - Package management

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js 18+** installed
- **npm** or **yarn** package manager
- **Supabase account** (free tier available)
- **fal.ai account** with API key
- **Google Cloud Console account** (for OAuth, optional)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# FAL AI Configuration (for video generation)
FAL_API_KEY=your-fal-api-key-here
```

### 4. Configure Supabase

See detailed instructions in:
- **[Authentication Setup](./README-AUTH.md)** - Quick start for auth
- **[Supabase Setup Guide](./supabase-setup.md)** - Comprehensive setup
- **[Database Migration](./supabase/README.md)** - Video history table

### 5. Run Database Migration

1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Navigate to SQL Editor
3. Run the migration from `supabase/migrations/001_create_video_history_table.sql`

### 6. Start Development Server

```bash
npm run dev
```

Visit **http://localhost:3000** to see your app!

## 📁 Project Structure

```
app/
├── api/
│   └── generate-video/         # Video generation API endpoint
├── auth/
│   └── callback/              # OAuth callback handler
├── dashboard/                 # Protected dashboard area
│   ├── generate/             # Video generation interface
│   └── profile/              # User profile page
├── forgot-password/          # Password recovery
├── login/                    # Login page
├── pricing/                  # Pricing plans page
├── reset-password/           # Password reset page
├── signup/                   # Signup page
├── features/                 # Features page
├── how-it-works/             # How it works page
├── templates/                # Templates page
├── layout.tsx                # Root layout
└── page.tsx                  # Landing page

components/
├── ui/                       # shadcn/ui components
├── benefits-grid.tsx         # Benefits section
├── editor-showcase.tsx       # Editor demo
├── faq.tsx                   # FAQ component
├── feature-grid.tsx          # Features grid
├── hero.tsx                  # Hero section
├── image-gallery.tsx         # Gallery component
├── pricing-section.tsx       # Pricing display
├── site-footer.tsx           # Footer
├── site-header.tsx           # Header/navigation
├── testimonials.tsx          # Testimonials section
├── use-cases.tsx             # Use cases section
└── video-history.tsx         # Video history list

lib/
└── supabase/
    ├── client.ts             # Client-side Supabase
    └── server.ts             # Server-side Supabase

hooks/
└── use-auth.ts               # Authentication hook

types/
└── video-history.ts          # TypeScript types

docs/
└── GOOGLE_AUTH_SETUP.md      # Google OAuth guide

supabase/
├── migrations/               # Database migrations
└── README.md                 # Database setup

middleware.ts                 # Route protection
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 📖 Documentation

### Setup Guides
- **[README-AUTH.md](./README-AUTH.md)** - Quick authentication setup (5 minutes)
- **[supabase-setup.md](./supabase-setup.md)** - Complete Supabase configuration
- **[VIDEO-GENERATION-SETUP.md](./VIDEO-GENERATION-SETUP.md)** - Video generation setup
- **[Google OAuth Setup](./docs/GOOGLE_AUTH_SETUP.md)** - Google sign-in configuration
- **[Database Setup](./supabase/README.md)** - Video history database

### Key Features Documentation
- Authentication with email/password and Google OAuth
- Protected routes with automatic redirects
- Video generation with quality selection
- Video history with status tracking
- Profile management and password reset

## 🌐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | ✅ Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | ✅ Yes |
| `FAL_API_KEY` | fal.ai API key for video generation | ✅ Yes |

**Note**: Environment variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Never prefix sensitive keys with `NEXT_PUBLIC_`.

## 🔒 Security Features

- ✅ Server-side authentication validation
- ✅ HTTP-only cookies for session storage
- ✅ Row Level Security (RLS) in database
- ✅ Environment variable protection
- ✅ CSRF protection via Supabase
- ✅ File upload validation (type & size)
- ✅ API route authentication checks

## 🎯 Key Pages

| Route | Description | Auth Required |
|-------|-------------|---------------|
| `/` | Landing page | No |
| `/login` | Login page | No |
| `/signup` | Signup page | No |
| `/forgot-password` | Password recovery | No |
| `/reset-password` | Password reset | Yes |
| `/pricing` | Pricing plans | No |
| `/dashboard` | User dashboard | Yes |
| `/dashboard/generate` | Video generation | Yes |
| `/dashboard/profile` | User profile | Yes |

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Setup for Production

1. Update Supabase URL Configuration:
   - Go to Supabase Dashboard → Authentication → URL Configuration
   - Set Site URL to your production domain
   - Add redirect URLs: `https://yourdomain.com/**`

2. Configure Google OAuth (if using):
   - Add production domain to authorized JavaScript origins
   - Add callback URL: `https://your-project.supabase.co/auth/v1/callback`

## 🐛 Troubleshooting

### Authentication Issues
- Ensure `.env.local` variables are set correctly
- Restart dev server after changing environment variables
- Check Supabase dashboard for authentication logs
- Verify email confirmation settings in Supabase

### Video Generation Issues
- Confirm `FAL_API_KEY` is valid and has credits
- Check image size (must be under 10MB)
- Verify script is not empty
- Check browser console for detailed errors

### Database Issues
- Ensure video_history table is created
- Check Row Level Security policies
- Verify user is authenticated
- Review Supabase logs

For detailed troubleshooting, see the documentation files in the project.

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Support

For issues and questions:
- Check the [documentation files](./docs)
- Review [Supabase documentation](https://supabase.com/docs)
- Check [fal.ai documentation](https://fal.ai/docs)
- Open an issue in the repository

## 🎉 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Supabase](https://supabase.com/) for authentication and database
- [fal.ai](https://fal.ai/) for AI video generation capabilities
- [Vercel](https://vercel.com/) for hosting and deployment

---

**Built with ❤️ using Next.js, Supabase, and AI**
