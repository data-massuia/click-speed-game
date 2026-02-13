// Grab references to HTML elements using their IDs
const clickBtn = document.getElementById('click-btn');
const timerDisplay = document.getElementById('timer');
const clickCountDisplay = document.getElementById('click-count');
const cpsDisplay = document.getElementById('cps');
const resultDiv = document.getElementById('result');
const highScoreDisplay = document.getElementById('high-score');

// Game state — these variables track what's happening
let clicks = 0;
let timeLeft = 10;
let gameRunning = false;
let timerInterval = null;

// Load high score from localStorage (survives browser refresh)
let highScore = parseInt(localStorage.getItem('clickSpeedHighScore')) || 0;
highScoreDisplay.textContent = highScore;

// Main click handler — this runs every time the button is clicked
clickBtn.addEventListener('click', () => {
    // First click starts the game
    if (!gameRunning) {
        startGame();
    }

    // Only count clicks while game is running
    if (gameRunning) {
        clicks++;
        clickCountDisplay.textContent = clicks;

        // Calculate clicks per second in real time
        const elapsed = 10 - timeLeft;
        if (elapsed > 0) {
            cpsDisplay.textContent = (clicks / elapsed).toFixed(1);
        }
    }
});

function startGame() {
    // Reset everything
    gameRunning = true;
    clicks = 0;
    timeLeft = 10;
    clickCountDisplay.textContent = '0';
    cpsDisplay.textContent = '0.0';
    timerDisplay.textContent = '10s';
    resultDiv.classList.add('hidden');
    clickBtn.textContent = 'Go Go Go!';

    // Start the countdown — runs every 1 second (1000 milliseconds)
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft + 's';

        // Time's up!
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    // Stop the timer
    gameRunning = false;
    clearInterval(timerInterval);

    // Calculate final CPS
    const finalCps = (clicks / 10).toFixed(1);
    cpsDisplay.textContent = finalCps;

    // Check for new high score
    let newRecord = false;
    if (clicks > highScore) {
        highScore = clicks;
        localStorage.setItem('clickSpeedHighScore', highScore);
        highScoreDisplay.textContent = highScore;
        newRecord = true;
    }

    // Show results
    resultDiv.innerHTML = `
        <h2>Time's Up!</h2>
        <p>You clicked <strong>${clicks}</strong> times<br>
        That's <strong>${finalCps}</strong> clicks per second</p>
        ${newRecord ? '<p class="new-record">New Record!</p>' : ''}
    `;
    resultDiv.classList.remove('hidden');

    // Reset button for next round
    clickBtn.textContent = 'Play Again';
}
