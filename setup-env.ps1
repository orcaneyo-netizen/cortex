# PowerShell script to set up .env.local file
# Run this script: .\setup-env.ps1

$secret = [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
$content = @"
DATABASE_URL="postgresql://user:password@localhost:5432/financial_copilot"
OPENAI_API_KEY="sk-your-openai-api-key-here"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="$secret"
"@

[System.IO.File]::WriteAllText('.env.local', $content)
Write-Host "✅ Created .env.local file" -ForegroundColor Green
Write-Host "📝 Generated NEXTAUTH_SECRET: $secret" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚠️  Next steps:" -ForegroundColor Yellow
Write-Host "1. Update DATABASE_URL with your PostgreSQL connection string"
Write-Host "2. Add your OPENAI_API_KEY (optional - app works without it)"
Write-Host "3. Run: npx prisma db push"
Write-Host "4. Run: npm run dev"
