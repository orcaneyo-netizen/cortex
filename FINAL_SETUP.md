# Final Setup & Testing Guide

## Current Status

✅ All code complete
✅ Prisma schema ready
✅ Migration files ready
⏳ Database connection needed

## Step 1: Set Up Database (Choose One)

### Option A: Supabase (Recommended - 2 minutes)

1. **Go to**: https://supabase.com
2. **Sign up** (free, use GitHub for fastest signup)
3. **Create New Project**:
   - Name: `financial-copilot`
   - Database Password: (save this!)
   - Region: Choose closest
4. **Wait 2 minutes** for project setup
5. **Get Connection String**:
   - Go to **Settings** (gear icon) → **Database**
   - Scroll to **Connection string**
   - Click **URI** tab
   - Copy the connection string
   - **Important**: Replace `[YOUR-PASSWORD]` with your actual password
6. **Update `.env.local`**:
   ```env
   DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres"
   ```

### Option B: Neon (Also Free)

1. Go to https://neon.tech
2. Sign up and create project
3. Copy connection string from dashboard
4. Update `.env.local`

### Option C: Local PostgreSQL

```bash
# Install PostgreSQL first, then:
createdb financial_copilot

# Update .env.local:
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/financial_copilot"
```

## Step 2: Run Migration

Once `DATABASE_URL` is configured:

```bash
# Create .env for Prisma (if not exists)
# Then run:
npx prisma migrate dev --name init
```

This creates all tables:
- users
- businesses
- finances
- compliance_deadlines
- decisions

## Step 3: Add OpenAI API Key (Optional)

1. Get API key from https://platform.openai.com/api-keys
2. Update `.env.local`:
   ```env
   OPENAI_API_KEY="sk-your-actual-key-here"
   ```

**Note**: App works without OpenAI - it will show an error when trying to generate decisions, but you can still test the rest of the flow.

## Step 4: Start Development Server

```bash
npm run dev
```

## Step 5: Test the Flow

### 1. Sign Up
- Open http://localhost:3000/auth
- Enter email: `test@example.com`
- Enter password: `password123`
- Click **Sign Up**
- Should redirect to `/dashboard`
- Creates user + business automatically

### 2. Enter Financial Data
- On dashboard, fill the form:
  - Monthly Revenue: `20000`
  - Monthly Expenses: `35000`
  - Cash Balance: `45000`
  - Outstanding Receivables: `25000` (optional)
- Click **Analyze**
- Should see:
  - Burn Rate: ₹15,000
  - Runway: 3.0 months
  - Status: WARNING

### 3. Get AI Decision
- Click **Get Decision** button
- If OpenAI API key is set: See AI-generated decision
- If not set: See error message (expected)

## Expected Results

**Financial Calculations:**
- Burn Rate = Expenses - Revenue (if negative, 0)
- Runway = Cash / Burn (in months)
- Status: CRITICAL (<2 months), WARNING (2-4 months), SAFE (>4 months)

**AI Decision Format:**
```
🔴 Critical Risks
🟡 Warning Signals
🟢 Safe Zones
🎯 Recommended Action
📉 Consequences of Inaction
📈 Expected Outcome
```

## Troubleshooting

**Migration fails:**
- Check DATABASE_URL is correct
- Ensure database exists
- Check network/firewall

**Sign up fails:**
- Check database connection
- Verify migration ran successfully
- Check browser console

**AI decision fails:**
- Check OPENAI_API_KEY is set (if you want AI)
- Or ignore - rest of app works without it

---

**Once database is set up, everything else is ready to test!** 🚀
