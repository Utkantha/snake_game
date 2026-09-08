// Game Configuration
const GRID_SIZE = 20;
const CELL_SIZE = 30;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 5;

// Game State
let canvas, ctx;
let snake = [];
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let food = { x: 0, y: 0 };
let score = 0;
let highScore = 0;
let gameRunning = false;
let gameLoop = null;
let gameSpeed = INITIAL_SPEED;

// Initialize Game
function init() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // Load high score from localStorage
    highScore = parseInt(localStorage.getItem('snakeHighScore') || '0');
    document.getElementById('high-score').textContent = highScore;
    
    // Load leaderboard
    loadLeaderboard();
    
    // Event Listeners
    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('restart-btn').addEventListener('click', startGame);
    document.getElementById('menu-btn').addEventListener('click', showMenu);
    
    // Keyboard Controls
    document.addEventListener('keydown', handleKeyPress);
    
    // Touch Controls
    document.querySelectorAll('.control-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const dir = btn.getAttribute('data-direction');
            handleDirectionChange(dir);
        });
    });
    
    // Initialize snake position
    resetGame();
}

// Reset Game State
function resetGame() {
    const centerX = Math.floor(GRID_SIZE / 2);
    const centerY = Math.floor(GRID_SIZE / 2);
    
    snake = [
        { x: centerX, y: centerY },
        { x: centerX - 1, y: centerY },
        { x: centerX - 2, y: centerY }
    ];
    
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    gameSpeed = INITIAL_SPEED;
    document.getElementById('current-score').textContent = score;
    generateFood();
}

// Start Game
function startGame() {
    resetGame();
    gameRunning = true;
    document.getElementById('start-overlay').classList.add('hidden');
    document.getElementById('game-overlay').classList.add('hidden');
    
    if (gameLoop) {
        clearInterval(gameLoop);
    }
    
    gameLoop = setInterval(update, gameSpeed);
    draw();
}

// Show Menu
function showMenu() {
    gameRunning = false;
    if (gameLoop) {
        clearInterval(gameLoop);
        gameLoop = null;
    }
    document.getElementById('start-overlay').classList.remove('hidden');
    document.getElementById('game-overlay').classList.add('hidden');
}

// Game Over
function gameOver() {
    gameRunning = false;
    if (gameLoop) {
        clearInterval(gameLoop);
        gameLoop = null;
    }
    
    // Update high score
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('snakeHighScore', highScore.toString());
        document.getElementById('high-score').textContent = highScore;
        saveScore(score);
    }
    
    document.getElementById('final-score').textContent = score;
    document.getElementById('game-overlay').classList.remove('hidden');
    
    // Save score to backend
    saveScore(score);
}

// Update Game State
function update() {
    // Update direction
    direction = { ...nextDirection };
    
    // Calculate new head position
    const head = { ...snake[0] };
    head.x += direction.x;
    head.y += direction.y;
    
    // Check wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        gameOver();
        return;
    }
    
    // Check self collision
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameOver();
            return;
        }
    }
    
    // Add new head
    snake.unshift(head);
    
    // Check food collision
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        document.getElementById('current-score').textContent = score;
        generateFood();
        
        // Increase speed slightly
        if (gameSpeed > 80) {
            gameSpeed -= SPEED_INCREMENT;
            clearInterval(gameLoop);
            gameLoop = setInterval(update, gameSpeed);
        }
    } else {
        // Remove tail if no food eaten
        snake.pop();
    }
    
    draw();
}

// Draw Game
function draw() {
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    ctx.strokeStyle = '#16213e';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, canvas.height);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(canvas.width, i * CELL_SIZE);
        ctx.stroke();
    }
    
    // Draw snake
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#4ade80' : '#22c55e';
        ctx.fillRect(
            segment.x * CELL_SIZE + 2,
            segment.y * CELL_SIZE + 2,
            CELL_SIZE - 4,
            CELL_SIZE - 4
        );
        
        // Draw eyes on head
        if (index === 0) {
            ctx.fillStyle = '#1a1a2e';
            const eyeSize = 4;
            const eyeOffset = 8;
            
            if (direction.x === 1) { // Right
                ctx.fillRect(segment.x * CELL_SIZE + eyeOffset + 10, segment.y * CELL_SIZE + 8, eyeSize, eyeSize);
                ctx.fillRect(segment.x * CELL_SIZE + eyeOffset + 10, segment.y * CELL_SIZE + 18, eyeSize, eyeSize);
            } else if (direction.x === -1) { // Left
                ctx.fillRect(segment.x * CELL_SIZE + eyeOffset, segment.y * CELL_SIZE + 8, eyeSize, eyeSize);
                ctx.fillRect(segment.x * CELL_SIZE + eyeOffset, segment.y * CELL_SIZE + 18, eyeSize, eyeSize);
            } else if (direction.y === -1) { // Up
                ctx.fillRect(segment.x * CELL_SIZE + 8, segment.y * CELL_SIZE + eyeOffset, eyeSize, eyeSize);
                ctx.fillRect(segment.x * CELL_SIZE + 18, segment.y * CELL_SIZE + eyeOffset, eyeSize, eyeSize);
            } else if (direction.y === 1) { // Down
                ctx.fillRect(segment.x * CELL_SIZE + 8, segment.y * CELL_SIZE + eyeOffset + 10, eyeSize, eyeSize);
                ctx.fillRect(segment.x * CELL_SIZE + 18, segment.y * CELL_SIZE + eyeOffset + 10, eyeSize, eyeSize);
            }
        }
    });
    
    // Draw food
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(
        food.x * CELL_SIZE + CELL_SIZE / 2,
        food.y * CELL_SIZE + CELL_SIZE / 2,
        CELL_SIZE / 2 - 4,
        0,
        2 * Math.PI
    );
    ctx.fill();
    
    // Draw food glow
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;
}

// Generate Food
function generateFood() {
    let newFood;
    do {
        newFood = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    
    food = newFood;
}

// Handle Keyboard Input
function handleKeyPress(e) {
    if (!gameRunning && e.key !== 'Enter') return;
    
    const key = e.key.toLowerCase();
    
    // Arrow keys or WASD
    if (key === 'arrowup' || key === 'w') {
        e.preventDefault();
        handleDirectionChange('up');
    } else if (key === 'arrowdown' || key === 's') {
        e.preventDefault();
        handleDirectionChange('down');
    } else if (key === 'arrowleft' || key === 'a') {
        e.preventDefault();
        handleDirectionChange('left');
    } else if (key === 'arrowright' || key === 'd') {
        e.preventDefault();
        handleDirectionChange('right');
    } else if (key === 'enter' && !gameRunning) {
        startGame();
    }
}

// Handle Direction Change
function handleDirectionChange(dir) {
    if (!gameRunning) return;
    
    const directions = {
        'up': { x: 0, y: -1 },
        'down': { x: 0, y: 1 },
        'left': { x: -1, y: 0 },
        'right': { x: 1, y: 0 }
    };
    
    const newDir = directions[dir];
    
    // Prevent reversing into itself
    if (newDir.x === -direction.x && newDir.y === -direction.y) {
        return;
    }
    
    nextDirection = newDir;
}

// Save Score to Backend
async function saveScore(score) {
    try {
        const response = await fetch('/api/scores', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ score: score })
        });
        
        if (response.ok) {
            loadLeaderboard();
        }
    } catch (error) {
        console.error('Error saving score:', error);
    }
}

// Load Leaderboard
async function loadLeaderboard() {
    const leaderboardList = document.getElementById('leaderboard-list');
    leaderboardList.innerHTML = '<p class="loading">Loading...</p>';
    
    try {
        const response = await fetch('/api/scores');
        if (!response.ok) throw new Error('Failed to load leaderboard');
        
        const data = await response.json();
        
        if (data.scores && data.scores.length > 0) {
            leaderboardList.innerHTML = '';
            data.scores.forEach((entry, index) => {
                const item = document.createElement('div');
                item.className = 'leaderboard-item';
                item.innerHTML = `
                    <span class="rank">#${index + 1}</span>
                    <span class="score">${entry.score}</span>
                `;
                leaderboardList.appendChild(item);
            });
        } else {
            leaderboardList.innerHTML = '<p class="error">No scores yet. Be the first!</p>';
        }
    } catch (error) {
        console.error('Error loading leaderboard:', error);
        leaderboardList.innerHTML = '<p class="error">Failed to load leaderboard</p>';
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);

