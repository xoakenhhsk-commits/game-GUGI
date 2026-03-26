@echo off
echo ========================================
echo   STREET SELLER SIMULATOR - DEPLOY
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed!
    echo Please install from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo [OK] Git is installed
echo.

REM Check if Vercel CLI is installed
vercel --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Vercel CLI not found. Installing...
    npm install -g vercel
)

echo [OK] Vercel CLI is ready
echo.

REM Initialize Git repository if not exists
if not exist .git (
    echo [INFO] Initializing Git repository...
    git init
    echo.
)

REM Add all files
echo [INFO] Adding files to Git...
git add .
echo.

REM Commit
echo [INFO] Committing changes...
git commit -m "Deploy to Vercel - %date% %time%"
echo.

REM Check if remote exists
git remote -v | findstr origin >nul 2>&1
if %errorlevel% neq 0 (
    echo ========================================
    echo   SETUP GITHUB REMOTE
    echo ========================================
    echo.
    echo Please create a repository on GitHub first:
    echo 1. Go to https://github.com/new
    echo 2. Repository name: street-seller-simulator
    echo 3. Click "Create repository"
    echo 4. Copy the repository URL
    echo.
    set /p REPO_URL="Enter your GitHub repository URL: "
    git remote add origin %REPO_URL%
    echo.
)

REM Push to GitHub
echo ========================================
echo   PUSHING TO GITHUB
echo ========================================
echo.
git branch -M main
git push -u origin main
if %errorlevel% neq 0 (
    echo [ERROR] Failed to push to GitHub
    echo Please check your repository settings
    pause
    exit /b 1
)

echo.
echo [OK] Successfully pushed to GitHub!
echo.

REM Deploy to Vercel
echo ========================================
echo   DEPLOYING TO VERCEL
echo ========================================
echo.
echo Starting Vercel deployment...
echo.

REM Check if logged in to Vercel
vercel whoami >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Not logged in to Vercel. Please login...
    vercel login
    echo.
)

echo Deploying to production...
vercel --prod

echo.
echo ========================================
echo   DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo Your game is now online!
echo Check your Vercel dashboard for the URL.
echo.

pause
