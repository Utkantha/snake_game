@echo off
echo ========================================
echo    Python Installation Checker
echo ========================================
echo.

echo Checking for Python...
echo.

python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Python is installed!
    python --version
    echo.
    echo Checking for pip...
    python -m pip --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo [OK] pip is available!
        python -m pip --version
        echo.
        echo ========================================
        echo    Your system is ready!
        echo ========================================
        echo.
        echo You can now run: install_and_run.bat
        echo.
    ) else (
        echo [ERROR] pip is not available
        echo Try running: python -m ensurepip --upgrade
    )
) else (
    echo [ERROR] Python is NOT installed or not in PATH
    echo.
    echo ========================================
    echo    How to Install Python
    echo ========================================
    echo.
    echo Method 1: Official Python (Recommended)
    echo   1. Visit: https://www.python.org/downloads/
    echo   2. Download the latest Python 3.x
    echo   3. IMPORTANT: Check "Add Python to PATH" during installation
    echo   4. Complete the installation
    echo   5. Restart your computer (recommended)
    echo   6. Run this script again to verify
    echo.
    echo Method 2: Microsoft Store
    echo   1. Open Microsoft Store
    echo   2. Search for "Python 3.11" or "Python 3.12"
    echo   3. Click Install
    echo   4. Run this script again to verify
    echo.
    echo After installation, close ALL terminal windows
    echo and open a new one, then run this script again.
    echo.
)

echo.
pause

