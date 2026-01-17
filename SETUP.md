# Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/financial_copilot"
   OPENAI_API_KEY="your-openai-api-key-here"
   ```

3. **Set Up Database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

5. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Setup

### Option 1: Local PostgreSQL

1. Install PostgreSQL on your machine
2. Create a database:
   ```sql
   CREATE DATABASE financial_copilot;
   ```
3. Update `DATABASE_URL` in `.env` with your credentials

### Option 2: Cloud Database (Recommended for Production)

- Use services like:
  - [Supabase](https://supabase.com) (Free tier available)
  - [Neon](https://neon.tech) (Free tier available)
  - [Railway](https://railway.app) (Free tier available)
  - [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)

## OpenAI API Key

1. Sign up at [OpenAI](https://platform.openai.com)
2. Create an API key in your account settings
3. Add it to your `.env` file

**Note**: The application uses GPT-4 Turbo. Make sure your OpenAI account has access and sufficient credits.

## Demo Mode

The dashboard currently runs in demo mode with mock data. To use real data:

1. Set up authentication (integrate with your preferred auth provider)
2. Create a company record in the database
3. Update the `DEMO_COMPANY_ID` in `src/app/dashboard/page.tsx` or implement proper session management

## Seeding Demo Data

You can use the seed utility to populate sample data:

```typescript
import { seedDemoData } from '@/lib/seed-demo'

// After creating a user and company
await seedDemoData(userId, companyId)
```

## Troubleshooting

### Prisma Issues
- Make sure PostgreSQL is running
- Verify `DATABASE_URL` is correct
- Run `npx prisma generate` if you see Prisma client errors

### OpenAI API Issues
- Verify your API key is correct
- Check your OpenAI account has credits
- The app will fall back to rule-based recommendations if AI fails

### Build Issues
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Regenerate Prisma client: `npx prisma generate`

## Next Steps

1. **Add Authentication**: Integrate NextAuth.js or your preferred auth solution
2. **Add Data Import**: Create forms/importers for financial data
3. **Add Notifications**: Set up email/SMS alerts for critical risks
4. **Add Reporting**: Create detailed financial reports
5. **Add Integrations**: Connect with accounting software (QuickBooks, Xero, etc.)
