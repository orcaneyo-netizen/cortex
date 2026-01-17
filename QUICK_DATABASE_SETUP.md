# Quick Database Setup (2 Minutes)

## ⚡ Fastest Option: Supabase

### Step 1: Create Supabase Project
1. Go to https://supabase.com
2. Click "Start your project" (free)
3. Sign up with GitHub (fastest)
4. Click "New Project"
5. Fill in:
   - **Name**: `financial-copilot`
   - **Database Password**: (save this - you'll need it!)
   - **Region**: Choose closest to you
6. Click "Create new project"
7. Wait ~2 minutes for setup

### Step 2: Get Connection String
1. Once project is ready, go to **Settings** (gear icon)
2. Click **Database** in left sidebar
3. Scroll to **Connection string**
4. Click **URI** tab
5. Copy the connection string (looks like):
   ```
   postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```
6. **Important**: Replace `[YOUR-PASSWORD]` with the password you set in Step 1

### Step 3: Update .env.local
1. Open `.env.local` in your project
2. Replace the `DATABASE_URL` line with:
   ```env
   DATABASE_URL="your-copied-connection-string-here"
   ```
3. Save the file

### Step 4: Run Migration
```bash
npx prisma migrate dev --name init
```

### Step 5: Test!
```bash
npm run dev
```

Then:
1. Open http://localhost:3000
2. Go to `/auth`
3. Sign up with email + password
4. Enter financial data
5. See results!

---

## Alternative: Neon (Also Free)

1. Go to https://neon.tech
2. Sign up
3. Create project
4. Copy connection string
5. Update `.env.local`
6. Run migration

---

## Alternative: Local PostgreSQL

```bash
# Install PostgreSQL (if not installed)
# Windows: Download from postgresql.org
# Mac: brew install postgresql
# Linux: sudo apt install postgresql

# Create database
createdb financial_copilot

# Update .env.local
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/financial_copilot"

# Run migration
npx prisma migrate dev --name init
```

---

**Once database is set up, the app is ready to test!** 🚀
