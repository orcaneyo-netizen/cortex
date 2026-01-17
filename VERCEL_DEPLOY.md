# Vercel Deployment Guide

## ✅ Pre-Deployment Checklist

- [x] Build passes: `npm run build`
- [x] No TypeScript errors
- [x] All routes compile
- [x] Old unused files removed

## Environment Variables (Vercel Dashboard)

Add these in Vercel project settings:

```
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...
NODE_ENV=production
```

**Note**: `NEXTAUTH_SECRET` not needed (we use cookie-based auth)

## Build Settings

Vercel will auto-detect Next.js. No special configuration needed.

## Database Setup

### Option 1: Vercel Postgres (Recommended)

1. In Vercel dashboard, go to **Storage**
2. Click **Create Database** → **Postgres**
3. Vercel auto-provides `DATABASE_URL`
4. Run migration after first deploy:
   ```bash
   npx prisma migrate deploy
   ```

### Option 2: External Database

Use Supabase/Neon/Railway and add connection string to Vercel env vars.

## Deployment Steps

### Method 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Method 2: GitHub Integration

1. Push code to GitHub
2. Connect repo to Vercel
3. Vercel auto-deploys on push

## Post-Deployment

1. **Run migrations**:
   ```bash
   npx prisma migrate deploy
   ```
   Or use Vercel's build command to auto-run.

2. **Test the app**:
   - Sign up
   - Enter financial data
   - Generate AI decision

## Build Command (Optional)

Add to `package.json` if you want auto-migrations:

```json
{
  "scripts": {
    "build": "prisma generate && prisma migrate deploy && next build"
  }
}
```

## Troubleshooting

**Build fails:**
- Check all env vars are set
- Verify DATABASE_URL is accessible
- Check build logs in Vercel dashboard

**Database connection fails:**
- Verify DATABASE_URL is correct
- Check database allows connections from Vercel IPs
- For Supabase: Use connection pooling URL

**AI decisions fail:**
- Verify OPENAI_API_KEY is set
- Check API key has credits
- App works without it (shows error)

---

**Ready to deploy!** 🚀
