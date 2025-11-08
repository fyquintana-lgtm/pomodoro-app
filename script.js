* {
 margin: 0;
 padding: 0;
  box-sizing: border-box;
}
body {
    font-family: 'Arial', sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}.container {
    text-align: center;
    background: white;
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}h1 {
    color: #333;
    margin-bottom: 30px;
    font-size: 2.5em;
}

.timer {
    margin: 20px 0;
}
.time-display {
    font-size: 4em;
    font-weight: bold;
    color: #333;
    margin: 20px 0;
    font-family: 'Courier New', monospace;
}.controls {
    margin-top: 20px;
}
button {
    background: #667eea;
    color: white;
    border: none;
    padding: 12px 24px;
    margin: 0 10px;
    border-radius: 25px;
    font-size: 1.1em;
    cursor: pointer;
    transition: all 0.3s ease;
}button:hover {
    background: #764ba2;
    transform: translateY(-2px);
}

button:active {
    transform: translateY(0);
}button:disabled {
    background: #ccc;
    cursor: not-allowed;
}'@ | Out-File -FilePath "styles.css" -Encoding UTF8

@'
class PomodoroTimer {
constructor() {
this.workTime = 25 * 60; // 25 minutes in seconds
        this.breakTime = 5 * 60; // 5 minutes in seconds
        this.timeLeft = this.workTime;
        this.isRunning = false;
        this.isWorkTime = true;
        this.interval = null;   this.initializeElements();
        this.attachEventListeners();
        this.updateDisplay();
    } initializeElements() {
        this.timeDisplay = document.querySelector('.time-display');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
    } attachEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
    } start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.interval = setInterval(() => this.tick(), 1000);
        }
    }pause() {
        this.isRunning = false;
        clearInterval(this.interval);
    }reset() {
        this.pause();
        this.isWorkTime = true;
        this.timeLeft = this.workTime;
        this.updateDisplay();
    }
    tick() {
        this.timeLeft--;
        
        if (this.timeLeft <= 0) {
            this.switchMode();
        }
        
        this.updateDisplay();
    }witchMode() {
        this.isWorkTime = !this.isWorkTime;
        this.timeLeft = this.isWorkTime ? this.workTime : this.breakTime;
        
        // Play sound or show notification
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(this.isWorkTime ? '¡Tiempo de trabajo!' : '¡Tiempo de descanso!');
        }
      }

    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Update document title
        document.title = `${this.timeDisplay.textContent} - Pomodoro Timer`;
    }
}
// Initialize the timer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new PomodoroTimer();
});

// Request notification permission
if ('Notification' in window) {
    Notification.requestPermission();
}
