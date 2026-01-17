# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Database

**Option A: Local PostgreSQL**
```bash
# Create database
createdb financial_copilot

# Or using psql
psql -U postgres
CREATE DATABASE financial_copilot;
```

**Option B: Cloud Database (Recommended)**
- [Supabase](https://supabase.com) - Free tier available
- [Neon](https://neon.tech) - Free tier available
- [Railway](https://railway.app) - Free tier available

### 3. Configure Environment

Create `.env.local`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/financial_copilot"
OPENAI_API_KEY="sk-your-key-here"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
```

Generate NextAuth secret:
```bash
openssl rand -base64 32
```

### 4. Initialize Database
```bash
npx prisma generate
npx prisma db push
```

### 5. Run Development Server
```bash
npm run dev
```

### 6. Open Browser
Visit [http://localhost:3000](http://localhost:3000)

## 📝 First Steps

1. **Sign Up**
   - Go to `/auth`
   - Create account with email/password
   - System auto-creates your company

2. **Add Financial Data**
   - Click "Update Financial Data"
   - Enter:
     - Cash Balance: `45000`
     - Monthly Revenue: `20000`
     - Monthly Expenses: `35000`
   - Click Save

3. **View Dashboard**
   - See your financial health status
   - Get AI recommendations
   - Review risks and metrics

4. **Add Compliance Deadlines**
   - Click "Add Compliance Deadline"
   - Enter tax deadlines, filings, etc.
   - AI will factor these into recommendations

## 🎯 What You Get

- **Financial Health Status** - Instant view of runway
- **AI Recommendations** - Actionable next steps
- **Risk Analysis** - 30/60/90 day forecasts
- **Key Metrics** - Cash, burn rate, cash flow

## 🔧 Troubleshooting

**Database Connection Issues**
- Verify `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Check firewall/network settings

**NextAuth Errors**
- Verify `NEXTAUTH_SECRET` is set
- Check `NEXTAUTH_URL` matches your domain
- Clear browser cookies if session issues

**OpenAI API Errors**
- Verify API key is correct
- Check account has credits
- App falls back to rule-based recommendations if AI fails

**Build Errors**
- Run `npx prisma generate` again
- Delete `.next` folder and rebuild
- Check Node.js version (18+)

## 📦 Production Deployment

See `DEPLOYMENT.md` for Vercel deployment instructions.

## 🎉 You're Ready!

The app is now running with:
- ✅ Authentication
- ✅ Financial calculations
- ✅ AI decision engine
- ✅ Compliance tracking
- ✅ Clean, focused UI

Start making better financial decisions! 🚀
