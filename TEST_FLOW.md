# Test Flow Guide

## Prerequisites

✅ Database connection configured in `.env.local`

## Step 1: Run Migration

```bash
npx prisma migrate dev --name init
```

This will:
- Create migration files
- Apply schema to database
- Create all tables (users, businesses, finances, compliance_deadlines, decisions)

## Step 2: Start Development Server

```bash
npm run dev
```

## Step 3: Test the Flow

### 1. Sign Up
- Open http://localhost:3000/auth
- Enter email and password
- Click "Sign Up"
- Should redirect to `/dashboard`
- Creates user + business automatically

### 2. Enter Financial Data
- On dashboard, you'll see "Financial Snapshot" form
- Enter:
  - Monthly Revenue: `20000`
  - Monthly Expenses: `35000`
  - Cash Balance: `45000`
  - Outstanding Receivables: `25000` (optional)
- Click "Analyze"

### 3. See Results
- Burn Rate: ₹15,000 (expenses - revenue)
- Runway: 3.0 months (cash / burn)
- Status: WARNING (2-4 months runway)

## Expected Results

**With sample data above:**
- Burn Rate: ₹15,000/month
- Runway: 3.0 months
- Status: WARNING (yellow)

**Status Logic:**
- CRITICAL: < 2 months (red)
- WARNING: 2-4 months (yellow)
- SAFE: > 4 months (green)

## Troubleshooting

**Migration fails:**
- Check DATABASE_URL is correct
- Ensure database exists
- Check network/firewall

**Sign up fails:**
- Check database connection
- Verify Prisma client is generated
- Check browser console for errors

**Form doesn't submit:**
- Check server logs
- Verify session is set
- Check database connection

---

**Once database is set up, follow these steps to test!** 🚀
