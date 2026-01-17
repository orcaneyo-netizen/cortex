# Database Migration Guide

## Current Status

✅ **Prisma Schema**: Updated to new minimal structure
✅ **Prisma Client**: Generated successfully
⏳ **Database**: Needs connection string configured

## The Issue

Your `.env.local` has a placeholder `DATABASE_URL`. You need a **real database connection** to run migrations.

## Quick Setup (Choose One)

### Option 1: Supabase (Easiest - 2 minutes) ⭐

1. Go to https://supabase.com
2. Sign up (free)
3. Click "New Project"
4. Fill in:
   - Project name: `financial-copilot`
   - Database password: (choose a strong password)
   - Region: (choose closest)
5. Wait 2 minutes for setup
6. Go to **Settings** → **Database**
7. Find **Connection string** → **URI**
8. Copy the connection string (looks like):
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   ```
9. Replace `[YOUR-PASSWORD]` with your actual password
10. Update `.env.local`:
    ```env
    DATABASE_URL="postgresql://postgres:your-actual-password@db.xxxxx.supabase.co:5432/postgres"
    ```

### Option 2: Neon (Also Easy)

1. Go to https://neon.tech
2. Sign up (free)
3. Create project
4. Copy connection string from dashboard
5. Update `.env.local` with the connection string

### Option 3: Local PostgreSQL

1. Install PostgreSQL
2. Create database:
   ```bash
   createdb financial_copilot
   ```
3. Update `.env.local`:
   ```env
   DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/financial_copilot"
   ```

## After Database is Configured

Once you have a real `DATABASE_URL` in `.env.local`:

```bash
# Run migration
npx prisma migrate dev --name init

# This will:
# 1. Create migration files
# 2. Apply to database
# 3. Generate Prisma client
```

## Verify It Works

```bash
# Test connection
npx prisma db pull

# Open database GUI
npx prisma studio
```

## Troubleshooting

**Error: "Environment variable not found: DATABASE_URL"**
- Make sure `.env.local` exists
- Check the file has `DATABASE_URL=...` (no spaces around `=`)
- Restart terminal/command prompt

**Error: "Can't reach database server"**
- Verify connection string is correct
- Check database is running (for local)
- Check firewall/network (for cloud)

**Error: "Database does not exist"**
- Create the database first
- Or use the default database from connection string

---

**Next Step**: Set up your database, update `.env.local`, then run the migration! 🚀
