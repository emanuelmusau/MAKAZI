@echo off
REM Makazi Backend Quick Start Script for Windows

echo.
echo 🚀 Starting Makazi Backend Setup...
echo.

REM Check Node.js installation
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install it from https://nodejs.org
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js detected: %NODE_VERSION%
echo.

REM Navigate to server directory
cd server
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Could not navigate to server directory
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
) else (
    echo ✓ Dependencies already installed
)

echo.
echo ⚙️  Checking environment configuration...
echo.

REM Check if .env exists
if not exist ".env" (
    echo ⚠️  .env file not found. Creating from .env.example...
    if exist ".env.example" (
        copy ".env.example" ".env"
        echo ✓ Created .env file. Please update with your credentials:
        echo   - MONGODB_URI
        echo   - ACCESS_TOKEN_SECRET
        echo   - REFRESH_TOKEN_SECRET
    ) else (
        echo ❌ .env.example not found
        exit /b 1
    )
) else (
    echo ✓ .env file exists
)

echo.
echo ✅ Setup complete!
echo.
echo 📝 Next steps:
echo 1. Update .env with your MongoDB connection string
echo 2. Generate strong JWT secrets (see BACKEND_SETUP.md)
echo 3. Start MongoDB service
echo 4. Run: npm run dev
echo.
echo 🌐 Server will run at: http://localhost:5000
echo.
pause
