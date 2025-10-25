# PowerShell script to get SHA-1 fingerprint for Google Sign-In setup
Write-Host "Getting SHA-1 fingerprint for Google Sign-In setup..." -ForegroundColor Green

# Navigate to android directory
Set-Location android

# Run gradlew signingReport
Write-Host "Running gradlew signingReport..." -ForegroundColor Yellow
.\gradlew.bat signingReport

Write-Host "`nLook for the SHA1 fingerprint in the debug keystore section above." -ForegroundColor Cyan
Write-Host "Copy that SHA1 fingerprint and use it in Google Cloud Console OAuth configuration." -ForegroundColor Cyan

# Navigate back to root
Set-Location ..

Write-Host "`nNext steps:" -ForegroundColor Green
Write-Host "1. Go to Google Cloud Console" -ForegroundColor White
Write-Host "2. Create OAuth 2.0 Client ID for Android" -ForegroundColor White
Write-Host "3. Use package name: com.expensebubbles.tracker" -ForegroundColor White
Write-Host "4. Use the SHA1 fingerprint from above" -ForegroundColor White
Write-Host "5. Download and replace google-services.json" -ForegroundColor White
