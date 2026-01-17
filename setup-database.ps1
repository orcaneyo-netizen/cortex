# Database Setup Helper Script
# This script helps you set up your database connection

Write-Host "`n🔧 Database Setup Helper`n" -ForegroundColor Cyan

Write-Host "Current DATABASE_URL in .env.local:" -ForegroundColor Yellow
$envContent = Get-Content .env.local -ErrorAction SilentlyContinue
if ($envContent) {
    $dbLine = $envContent | Select-String "DATABASE_URL"
    Write-Host $dbLine -ForegroundColor White
} else {
    Write-Host "  Not found" -ForegroundColor Red
}

Write-Host "`n📋 Choose your database option:`n" -ForegroundColor Cyan
Write-Host "1. Supabase (Recommended - Free)" -ForegroundColor Green
Write-Host "   → Sign up: https://supabase.com"
Write-Host "   → Create project → Get connection string`n"

Write-Host "2. Neon (Free tier)" -ForegroundColor Green
Write-Host "   → Sign up: https://neon.tech"
Write-Host "   → Create project → Copy connection string`n"

Write-Host "3. Local PostgreSQL" -ForegroundColor Green
Write-Host "   → Install PostgreSQL"
Write-Host "   → Create database: createdb financial_copilot"
Write-Host "   → Update .env.local with: postgresql://postgres:password@localhost:5432/financial_copilot`n"

Write-Host "4. Test current connection" -ForegroundColor Yellow
Write-Host "   → Will try to connect with current DATABASE_URL`n"

$choice = Read-Host "Enter choice (1-4)"

if ($choice -eq "4") {
    Write-Host "`nTesting database connection..." -ForegroundColor Cyan
    npx prisma db pull --print 2>&1 | Select-Object -First 10
} else {
    Write-Host "`nAfter updating DATABASE_URL in .env.local, run:" -ForegroundColor Yellow
    Write-Host "  npx prisma migrate dev --name init" -ForegroundColor White
    Write-Host "`nOr use:" -ForegroundColor Yellow
    Write-Host "  npx prisma db push" -ForegroundColor White
}
