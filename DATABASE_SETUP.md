# Database Setup Guide

## Quick Setup Options

### Option 1: Supabase (Recommended - Free & Easy) ⭐

1. **Sign up**: https://supabase.com
2. **Create new project**
3. **Get connection string**:
   - Go to Project Settings → Database
   - Copy the "Connection string" under "Connection pooling"
   - Format: `postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres`

4. **Update `.env.local`**:
   ```
   DATABASE_URL="your-supabase-connection-string-here"
   ```

### Option 2: Neon (Free Tier) ⭐

1. **Sign up**: https://neon.tech
2. **Create new project**
3. **Get connection string**:
   - Copy from dashboard
   - Format: `postgresql://[user]:[password]@[host]/[database]`

4. **Update `.env.local`**:
   ```
   DATABASE_URL="your-neon-connection-string-here"
   ```

### Option 3: Local PostgreSQL

1. **Install PostgreSQL** (if not installed):
   - Windows: https://www.postgresql.org/download/windows/
   - Or use Docker: `docker run --name postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres`

2. **Create database**:
   ```bash
   # Using psql
   psql -U postgres
   CREATE DATABASE financial_copilot;
   \q
   ```

3. **Update `.env.local`**:
   ```
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/financial_copilot"
   ```

## After Setting Up Database

Once you have your `DATABASE_URL` configured:

```bash
# Run migration
npx prisma migrate dev --name init

# Or use db push (faster, no migration history)
npx prisma db push
```

## Verify Connection

```bash
# Test connection
npx prisma db pull

# Open Prisma Studio (database GUI)
npx prisma studio
```
