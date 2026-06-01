# Deployment script for Job Hunter Agent for Elsa
# Make sure you have Node.js, GitHub CLI (gh) installed.

Write-Host "Initializing Git Repository..." -ForegroundColor Green
git init
git add .
git commit -m "Initial commit: Job Hunter Agent for Elsa"

Write-Host "Creating GitHub Repository..." -ForegroundColor Green
# This creates a private repository on your GitHub account
gh repo create job-hunter-elsa --private --source=. --remote=origin --push

Write-Host "Installing Vercel CLI globally..." -ForegroundColor Green
npm install -g vercel

Write-Host "Deploying to Vercel..." -ForegroundColor Green
vercel --prod
