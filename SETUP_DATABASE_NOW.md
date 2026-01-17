# Set Up Database Now (5 Minutes)

## ⚡ Quickest Path: Supabase

### Step 1: Create Supabase Account (1 minute)
1. Go to **https://supabase.com**
2. Click **"Start your project"** (free)
3. Sign up with **GitHub** (fastest) or email

### Step 2: Create Project (2 minutes)
1. Click **"New Project"**
2. Fill in:
   - **Name**: `financial-copilot`
   - **Database Password**: Choose a strong password (SAVE THIS!)
   - **Region**: Choose closest to you
3. Click **"Create new project"**
4. Wait ~2 minutes for setup

### Step 3: Get Connection String (1 minute)
1. Once project is ready, click **Settings** (gear icon, bottom left)
2. Click **Database** in left sidebar
3. Scroll to **"Connection string"** section
4. Click **"URI"** tab
5. You'll see something like:
   ```
   postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```
6. **Copy this string**
7. **Replace `[YOUR-PASSWORD]`** with the password you set in Step 2

### Step 4: Update .env.local (30 seconds)
1. Open `.env.local` in your project
2. Find the line: `DATABASE_URL="postgresql://user:password@localhost:5432/financial_copilot"`
3. Replace it with your Supabase connection string:
   ```env
   DATABASE_URL="postgresql://postgres.[PROJECT-REF]:YOUR-ACTUAL-PASSWORD@aws-0-[REGION].pooler.supabase.com:6543/postgres"
   ```
4. Save the file

### Step 5: Run Migration (30 seconds)
```bash
npx prisma migrate dev --name init
```

You should see:
```
✔ Migration applied successfully
```

### Step 6: Start Server
```bash
npm run dev
```

### Step 7: Test!
1. Open http://localhost:3000/auth
2. Sign up
3. Enter financials
4. Get AI decision

---

## Alternative: Neon (Also Free)

1. Go to https://neon.tech
2. Sign up
3. Create project
4. Copy connection string
5. Update `.env.local`
6. Run migration

---

**Total time: ~5 minutes** ⏱️
