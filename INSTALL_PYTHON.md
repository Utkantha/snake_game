# 🐍 Python Installation Guide

## You're seeing this because Python is not installed!

### Quick Fix: Install Python

#### Step 1: Download Python
1. Go to: **https://www.python.org/downloads/**
2. Click the big yellow "Download Python" button
3. The latest version will download automatically

#### Step 2: Install Python
1. Run the downloaded file (e.g., `python-3.12.0.exe`)
2. **IMPORTANT:** At the bottom of the installer, check this box:
   ```
   ☑ Add Python to PATH
   ```
3. Click "Install Now"
4. Wait for installation (takes 1-2 minutes)

#### Step 3: Verify Installation
1. **Close ALL PowerShell/Command Prompt windows**
2. Open a NEW PowerShell or Command Prompt
3. Type: `python --version`
4. You should see: `Python 3.12.0` (or similar)

#### Step 4: Run the Game
1. Navigate to the project folder
2. Double-click `check_python.bat` to verify everything works
3. Double-click `install_and_run.bat` to start the game!

---

## Alternative: Microsoft Store

1. Open Microsoft Store
2. Search for "Python 3.11" or "Python 3.12"
3. Click "Install"
4. After installation, close all terminal windows
5. Open a new PowerShell
6. Run `check_python.bat`

---

## Still Having Issues?

### If `python --version` still doesn't work:

1. **Try `py --version` instead** (Windows Python Launcher)
2. **Restart your computer** after installation
3. **Reinstall Python** and make sure "Add Python to PATH" is checked
4. **Manual PATH setup:**
   - Find where Python is installed (usually `C:\Users\YourName\AppData\Local\Programs\Python\Python3XX`)
   - Add it to Windows PATH manually (search "Environment Variables" in Windows)

### Need More Help?

- Python Official Docs: https://docs.python.org/3/using/windows.html
- Check the main `README.md` file for more details

