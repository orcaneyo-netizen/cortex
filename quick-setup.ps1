# Quick Setup Script
# Run this after you've updated DATABASE_URL in .env.local

Write-Host "`n🚀 Financial Copilot - Quick Setup`n" -ForegroundColor Cyan

# Check .env.local
if (-not (Test-Path .env.local)) {
    Write-Host "❌ .env.local not found" -ForegroundColor Red
    Write-Host "Please create .env.local first" -ForegroundColor Yellow
    exit
}

# Check DATABASE_URL
$envContent = Get-Content .env.local
$dbLine = $envContent | Select-String "DATABASE_URL"

if (-not $dbLine) {
    Write-Host "❌ DATABASE_URL not found in .env.local" -ForegroundColor Red
    exit
}

if ($dbLine -match "user:password" -or $dbLine -match "localhost:5432") {
    Write-Host "⚠️  DATABASE_URL appears to be placeholder" -ForegroundColor Yellow
    Write-Host "`nPlease set up a database first:" -ForegroundColor Yellow
    Write-Host "1. Go to https://supabase.com" -ForegroundColor White
    Write-Host "2. Create project" -ForegroundColor White
    Write-Host "3. Get connection string" -ForegroundColor White
    Write-Host "4. Update DATABASE_URL in .env.local`n" -ForegroundColor White
    Write-Host "See SETUP_DATABASE_NOW.md for detailed steps" -ForegroundColor Cyan
    exit
}

# Create .env for Prisma
$dbValue = ($dbLine.ToString().Split("=")[1]).Trim('"')
"DATABASE_URL=$dbValue" | Out-File -FilePath .env -Encoding utf8
Write-Host "✅ Created .env file`n" -ForegroundColor Green

# Run migration
Write-Host "📦 Running database migration...`n" -ForegroundColor Cyan
try {
    npx prisma migrate dev --name init 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Migration successful!`n" -ForegroundColor Green
    } else {
        Write-Host "❌ Migration failed. Check your DATABASE_URL.`n" -ForegroundColor Red
        exit
    }
} catch {
    Write-Host "❌ Migration error: $_`n" -ForegroundColor Red
    exit
}

# Check OpenAI key
$openaiLine = $envContent | Select-String "OPENAI_API_KEY"
if ($openaiLine -match "your-openai-api-key") {
    Write-Host "⚠️  OPENAI_API_KEY not set (optional)`n" -ForegroundColor Yellow
    Write-Host "AI features won't work, but you can test the rest.`n" -ForegroundColor Gray
} else {
    Write-Host "✅ OPENAI_API_KEY configured`n" -ForegroundColor Green
}

# Start server
Write-Host "🚀 Starting development server...`n" -ForegroundColor Cyan
Write-Host "Open http://localhost:3000 in your browser`n" -ForegroundColor Green
Write-Host "Test flow:" -ForegroundColor Yellow
Write-Host "  1. Go to /auth" -ForegroundColor White
Write-Host "  2. Sign up with email + password" -ForegroundColor White
Write-Host "  3. Click 'Load demo data' button" -ForegroundColor White
Write-Host "  4. Click 'Analyze'" -ForegroundColor White
Write-Host "  5. Click 'Get Decision' (if OpenAI key set)`n" -ForegroundColor White

npm run dev
