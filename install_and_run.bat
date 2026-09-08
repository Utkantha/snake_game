@echo off
echo ========================================
echo    Snake Game - Installation & Run
echo ========================================
echo.

echo Checking for Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo    ERROR: Python is not installed!
    echo ========================================
    echo.
    echo Python is required to run this game.
    echo.
    echo Please install Python from one of these options:
    echo.
    echo Option 1: Download from python.org (Recommended)
    echo   1. Go to: https://www.python.org/downloads/
    echo   2. Download Python 3.7 or higher
    echo   3. During installation, CHECK "Add Python to PATH"
    echo   4. Run this script again after installation
    echo.
    echo Option 2: Install from Microsoft Store
    echo   1. Open Microsoft Store
    echo   2. Search for "Python 3.11" or "Python 3.12"
    echo   3. Install it
    echo   4. Run this script again
    echo.
    echo After installing Python, close and reopen this window,
    echo then run this script again.
    echo.
    pause
    exit /b 1
)

echo Python found!
python --version
echo.

echo Step 1: Installing Python dependencies...
python -m pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo    ERROR: Failed to install dependencies!
    echo ========================================
    echo.
    echo This might be because:
    echo - No internet connection
    echo - pip needs to be upgraded
    echo.
    echo Trying to upgrade pip first...
    python -m pip install --upgrade pip
    echo.
    echo Retrying installation...
    python -m pip install -r requirements.txt
    
    if %errorlevel% neq 0 (
        echo.
        echo Installation still failed. Please check your internet connection.
        pause
        exit /b 1
    )
)

echo.
echo ========================================
echo    Dependencies installed successfully!
echo ========================================
echo.
echo Step 2: Starting the game server...
echo.
echo ========================================
echo    Game is starting!
echo ========================================
echo.
echo Open your browser and go to:
echo    http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

python app.py

pause

