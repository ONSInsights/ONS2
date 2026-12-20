param (
    [string]$Message = "Update codebase"
)

$ErrorActionPreference = "Stop"

Write-Host "Staging changes..." -ForegroundColor Cyan
git add .

$status = git status --porcelain
if (-not $status) {
    Write-Host "No changes to commit." -ForegroundColor Yellow
    exit 0
}

Write-Host "Committing changes with message: '$Message'..." -ForegroundColor Cyan
git commit -m "$Message"

Write-Host "Pushing to GitHub (origin main)..." -ForegroundColor Cyan
git push origin main

Write-Host "Successfully pushed to GitHub!" -ForegroundColor Green
