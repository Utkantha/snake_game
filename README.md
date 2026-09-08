# 🐍 Snake Game

A modern, production-ready Snake game built with Python (Flask), JavaScript, and HTML. Features smooth gameplay, leaderboard system, and a beautiful responsive UI.

## Features

- 🎮 Classic Snake gameplay with smooth controls
- 📊 Real-time score tracking and high score persistence
- 🏆 Global leaderboard system
- 🎨 Modern, responsive design with gradient themes
- ⌨️ Multiple control options (Arrow keys, WASD, or on-screen buttons)
- 📱 Mobile-friendly responsive layout
- 🚀 Production-ready codebase with error handling

## Prerequisites

- Python 3.7 or higher
- pip (Python package manager)

### Checking if Python is Installed

**Run this command in PowerShell or Command Prompt:**
```bash
python --version
```

**If you see an error like "Python was not found":**

Python is not installed. Follow these steps:

#### Installing Python (Windows)

1. **Download Python:**
   - Go to: https://www.python.org/downloads/
   - Download the latest Python 3.x version (3.11 or 3.12 recommended)

2. **Install Python:**
   - Run the downloaded installer
   - **CRITICAL:** Check the box "Add Python to PATH" at the bottom of the installer
   - Click "Install Now"
   - Wait for installation to complete

3. **Verify Installation:**
   - Close ALL terminal/PowerShell windows
   - Open a NEW PowerShell or Command Prompt
   - Run: `python --version`
   - You should see something like: `Python 3.12.0`

4. **Alternative: Use the checker script:**
   - Double-click `check_python.bat` in the project folder
   - It will tell you if Python is properly installed

**If Python is still not found after installation:**
- Restart your computer
- Make sure you checked "Add Python to PATH" during installation
- Try running `py --version` instead of `python --version`

## Installation & Running Instructions

### Step 1: Navigate to Project Directory

Open PowerShell or Command Prompt and navigate to the project folder:
```bash
cd C:\Users\H-P\Desktop\xyz
```

### Step 2: Install Python Dependencies

Install all required packages from `requirements.txt`:
```bash
pip install -r requirements.txt
```

**Alternative if pip doesn't work:**
```bash
python -m pip install -r requirements.txt
```

**Or if you have Python 3 specifically:**
```bash
python3 -m pip install -r requirements.txt
```

This will install:
- Flask (web framework)
- flask-cors (CORS support)
- Werkzeug (WSGI utilities)

### Step 3: Run the Application

Start the Flask server:
```bash
python app.py
```

**Alternative startup method:**
```bash
python run.py
```

You should see output like:
```
 * Running on http://0.0.0.0:5000
 * Debug mode: on
```

### Step 4: Open in Browser

Open your web browser and navigate to:
```
http://localhost:5000
```

or

```
http://127.0.0.1:5000
```

### Step 5: Enjoy Playing!

The game will load and you can start playing immediately!

## How to Play

- **Objective**: Control the snake to eat the red food. Each food item increases your score by 10 points and makes the snake grow longer.

- **Controls**:
  - **Arrow Keys** or **WASD**: Move the snake
  - **On-screen buttons**: Tap/click to change direction
  - **Enter**: Start a new game from the menu

- **Game Over**: The game ends when the snake hits the wall or itself.

- **Scoring**: Your score is automatically saved to the leaderboard if it's in the top 10.

## Project Structure

```
snake-game/
├── app.py                 # Flask backend server
├── requirements.txt       # Python dependencies
├── scores.json           # Leaderboard data (auto-generated)
├── templates/
│   └── index.html        # Main game page
└── static/
    ├── css/
    │   └── style.css     # Game styling
    └── js/
        └── game.js       # Game logic
```

## API Endpoints

- `GET /` - Main game page
- `GET /api/scores` - Get top 10 leaderboard scores
- `POST /api/scores` - Submit a new score
- `GET /api/health` - Health check endpoint

## Technologies Used

- **Backend**: Python, Flask, Flask-CORS
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: JSON file-based storage for scores

## Production Deployment

For production deployment, consider:

1. Using a production WSGI server (e.g., Gunicorn):
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

2. Setting up a proper database (PostgreSQL, MySQL) instead of JSON file storage

3. Adding environment variables for configuration

4. Setting up HTTPS with SSL certificates

5. Using a reverse proxy (Nginx) for better performance

## Customization

- **Game Speed**: Adjust `INITIAL_SPEED` and `SPEED_INCREMENT` in `static/js/game.js`
- **Grid Size**: Modify `GRID_SIZE` and `CELL_SIZE` in `static/js/game.js`
- **Colors**: Update color schemes in `static/css/style.css`
- **Scoring**: Change point values in the `update()` function in `static/js/game.js`

## License

This project is open source and available for personal and commercial use.

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## Acknowledgments

Built with ❤️ using Flask and vanilla JavaScript.

