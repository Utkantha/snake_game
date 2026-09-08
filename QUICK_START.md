# 🚀 Quick Start Guide

## How to Run the Snake Game

### Method 1: Using the Batch Script (Easiest - Windows)

1. **Double-click** `install_and_run.bat`
   - This will automatically install dependencies and start the game
   - The game will open at `http://localhost:5000`

### Method 2: Manual Installation (Step by Step)

#### Step 1: Open Terminal
- Press `Win + R`, type `cmd` or `powershell`, and press Enter
- Or right-click in the project folder and select "Open PowerShell here"

#### Step 2: Install Dependencies
```bash
pip install -r requirements.txt
```

**If that doesn't work, try:**
```bash
python -m pip install -r requirements.txt
```

**Or:**
```bash
python3 -m pip install -r requirements.txt
```

#### Step 3: Run the Game
```bash
python app.py
```

#### Step 4: Open Browser
- Open your web browser
- Go to: `http://localhost:5000`
- Start playing!

## Troubleshooting

### "python is not recognized" or "Python was not found"

**This means Python is not installed on your system.**

#### Solution: Install Python

**Option 1: Official Python (Recommended)**
1. Go to: https://www.python.org/downloads/
2. Download Python 3.7 or higher (latest version recommended)
3. **IMPORTANT:** During installation, check the box "Add Python to PATH"
4. Click "Install Now"
5. After installation, **close all terminal/PowerShell windows**
6. Open a new PowerShell/Command Prompt
7. Run `check_python.bat` to verify installation
8. Then run `install_and_run.bat`

**Option 2: Microsoft Store**
1. Open Microsoft Store
2. Search for "Python 3.11" or "Python 3.12"
3. Click "Install"
4. After installation, close all terminal windows
5. Open a new PowerShell/Command Prompt
6. Run `check_python.bat` to verify installation
7. Then run `install_and_run.bat`

**After installing Python:**
- You MUST close and reopen your terminal/PowerShell window
- Then run `check_python.bat` first to verify everything works
- Then run `install_and_run.bat` to start the game

### "pip is not recognized"
- Try: `python -m pip install -r requirements.txt`
- Or: `python3 -m pip install -r requirements.txt`

### Port 5000 already in use
- Another application is using port 5000
- Change the port in `config.py` or stop the other application

### Dependencies fail to install
- Make sure you have internet connection
- Try: `pip install --upgrade pip` first
- Then: `pip install -r requirements.txt`

## What Gets Installed?

The `requirements.txt` file installs:
- **Flask** - Web framework for the backend
- **flask-cors** - Enables cross-origin requests
- **Werkzeug** - WSGI utilities

## Need Help?

Check the main `README.md` file for more detailed information.

