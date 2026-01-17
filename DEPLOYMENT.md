# Deployment Guide

## Production-Ready Checklist

### ✅ Completed Features

1. **Authentication** - Email + password with NextAuth.js
2. **Financial Data Input** - Manual data entry forms
3. **Cash Runway & Burn Rate** - Calculated per formulas:
   - `burn = expenses - revenue` (if negative, burn is zero)
   - `runway_months = cash_balance / monthly_burn`
4. **Compliance Tracking** - Deadline tracking with penalties
5. **AI Decision Generation** - OpenAI GPT-4 with exact output format
6. **Clean Dashboard UI** - Focused on decisions, minimal clutter
7. **Vercel Ready** - Configured for deployment

### Environment Variables

Create `.env.local` for local development:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/financial_copilot"
OPENAI_API_KEY="your-openai-api-key"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
```

### Vercel Deployment

1. **Push to GitHub/GitLab**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variables in Vercel dashboard:
     - `DATABASE_URL` (use Vercel Postgres or external)
     - `OPENAI_API_KEY`
     - `NEXTAUTH_URL` (auto-set by Vercel)
     - `NEXTAUTH_SECRET` (generate with `openssl rand -base64 32`)

3. **Database Setup**
   - Option 1: Vercel Postgres (recommended)
     - Add Postgres in Vercel dashboard
     - `DATABASE_URL` is auto-provided
   - Option 2: External PostgreSQL
     - Use Supabase, Neon, or Railway
     - Add connection string to env vars

4. **Run Migrations**
   ```bash
   npx prisma generate
   npx prisma db push
   ```
   Or use Vercel's build command to auto-generate Prisma client.

### Build Configuration

Vercel will automatically:
- Detect Next.js
- Run `npm install`
- Run `npm run build`
- Deploy to production

### Post-Deployment

1. **Create First User**
   - Visit `/auth`
   - Sign up with email/password
   - System creates default company

2. **Add Financial Data**
   - Use "Update Financial Data" button
   - Enter cash balance, revenue, expenses
   - AI will generate recommendations

### Security Notes

- ✅ Passwords are hashed with bcrypt
- ✅ Sessions use JWT (stateless)
- ✅ Server actions for mutations
- ✅ Input validation on forms
- ✅ Environment variables for secrets

### Performance

- ✅ Server-side rendering for dashboard
- ✅ Minimal client-side JavaScript
- ✅ Optimized database queries
- ✅ No unnecessary dependencies

### Demo Mode

The app includes mock data fallback for demo purposes. Remove mock data in production by:
- Removing `getMockDashboardData()` function
- Ensuring all users have companies
- Handling empty state gracefully

## Support

For issues or questions, check:
- `README.md` - General setup
- `SETUP.md` - Development setup
- Prisma docs - Database schema
- NextAuth docs - Authentication
