# Setup and Test Script
Write-Host "`n🚀 Financial Copilot - Setup & Test`n" -ForegroundColor Cyan

# Check if .env.local exists
if (-not (Test-Path .env.local)) {
    Write-Host "❌ .env.local not found" -ForegroundColor Red
    Write-Host "Creating .env.local template..." -ForegroundColor Yellow
    $secret = [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
    $content = @"
DATABASE_URL="postgresql://user:password@localhost:5432/financial_copilot"
OPENAI_API_KEY=""
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="$secret"
"@
    [System.IO.File]::WriteAllText('.env.local', $content)
    Write-Host "✅ Created .env.local`n" -ForegroundColor Green
}

# Check DATABASE_URL
$envContent = Get-Content .env.local
$dbLine = $envContent | Select-String "DATABASE_URL"
if ($dbLine -match "user:password") {
    Write-Host "⚠️  DATABASE_URL needs to be configured`n" -ForegroundColor Yellow
    Write-Host "Quick Setup Options:" -ForegroundColor Cyan
    Write-Host "1. Supabase (Recommended - Free):" -ForegroundColor Green
    Write-Host "   → https://supabase.com"
    Write-Host "   → Create project → Get connection string`n"
    Write-Host "2. Neon (Free tier):" -ForegroundColor Green
    Write-Host "   → https://neon.tech`n"
    Write-Host "3. Local PostgreSQL:" -ForegroundColor Green
    Write-Host "   → Install PostgreSQL"
    Write-Host "   → createdb financial_copilot`n"
    Write-Host "After setting up database, update DATABASE_URL in .env.local`n" -ForegroundColor Yellow
    
    $continue = Read-Host "Do you have a database ready? (y/n)"
    if ($continue -ne "y") {
        Write-Host "`nPlease set up a database first. See MIGRATION_GUIDE.md for details." -ForegroundColor Yellow
        exit
    }
}

# Try to run migration
Write-Host "`n📦 Running database migration...`n" -ForegroundColor Cyan

# Use dotenv-cli or load .env.local manually
$env:DATABASE_URL = ($envContent | Select-String "DATABASE_URL").ToString().Split("=")[1].Trim('"')

try {
    npx prisma migrate dev --name init
    Write-Host "`n✅ Migration successful!`n" -ForegroundColor Green
} catch {
    Write-Host "`n❌ Migration failed. Check your DATABASE_URL.`n" -ForegroundColor Red
    Write-Host "Error: $_" -ForegroundColor Red
    exit
}

# Start dev server
Write-Host "🚀 Starting development server...`n" -ForegroundColor Cyan
Write-Host "Open http://localhost:3000 in your browser`n" -ForegroundColor Green
Write-Host "Test flow:" -ForegroundColor Yellow
Write-Host "1. Go to /auth" -ForegroundColor White
Write-Host "2. Sign up with email + password" -ForegroundColor White
Write-Host "3. You'll be redirected to /dashboard" -ForegroundColor White
Write-Host "4. Enter financial data and click Analyze`n" -ForegroundColor White

npm run dev
