# Test Flow Script
# Run this after database is set up

Write-Host "`n🧪 Testing Financial Copilot`n" -ForegroundColor Cyan

# Check if .env.local exists
if (-not (Test-Path .env.local)) {
    Write-Host "❌ .env.local not found" -ForegroundColor Red
    exit
}

# Check DATABASE_URL
$envContent = Get-Content .env.local
$dbLine = $envContent | Select-String "DATABASE_URL"

if ($dbLine -match "user:password" -or $dbLine -match "localhost:5432") {
    Write-Host "⚠️  DATABASE_URL appears to be placeholder" -ForegroundColor Yellow
    Write-Host "Please set up a database first (see FINAL_SETUP.md)`n" -ForegroundColor Yellow
    exit
}

Write-Host "✅ DATABASE_URL configured`n" -ForegroundColor Green

# Try to run migration
Write-Host "📦 Running database migration...`n" -ForegroundColor Cyan

# Create .env for Prisma
$dbValue = ($dbLine.ToString().Split("=")[1]).Trim('"')
"DATABASE_URL=$dbValue" | Out-File -FilePath .env -Encoding utf8

try {
    npx prisma migrate dev --name init 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Migration successful!`n" -ForegroundColor Green
    } else {
        Write-Host "❌ Migration failed. Check your database connection.`n" -ForegroundColor Red
        exit
    }
} catch {
    Write-Host "❌ Migration error: $_`n" -ForegroundColor Red
    exit
}

# Check OpenAI API key
$openaiLine = $envContent | Select-String "OPENAI_API_KEY"
if ($openaiLine -match "your-openai-api-key") {
    Write-Host "⚠️  OPENAI_API_KEY not set (optional - AI features won't work)`n" -ForegroundColor Yellow
} else {
    Write-Host "✅ OPENAI_API_KEY configured`n" -ForegroundColor Green
}

# Start dev server
Write-Host "🚀 Starting development server...`n" -ForegroundColor Cyan
Write-Host "Open http://localhost:3000 in your browser`n" -ForegroundColor Green
Write-Host "Test flow:" -ForegroundColor Yellow
Write-Host "  1. Go to /auth" -ForegroundColor White
Write-Host "  2. Sign up with email + password" -ForegroundColor White
Write-Host "  3. Enter financial data" -ForegroundColor White
Write-Host "  4. Click 'Get Decision' (if OpenAI key is set)`n" -ForegroundColor White

npm run dev
