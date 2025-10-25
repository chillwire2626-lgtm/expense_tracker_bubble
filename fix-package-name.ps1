# PowerShell script to fix the package name in the generated file
$filePath = "android\app\build\generated\autolinking\src\main\java\com\facebook\react\ReactNativeApplicationEntryPoint.java"

if (Test-Path $filePath) {
    $content = Get-Content $filePath -Raw
    $content = $content -replace "com\.expense\.BuildConfig", "com.expensetracker.app.BuildConfig"
    Set-Content $filePath $content
    Write-Host "Fixed package name in generated file"
} else {
    Write-Host "Generated file not found"
}
