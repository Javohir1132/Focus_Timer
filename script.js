const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const progress = document.getElementById('progress');
const modeToggle = document.getElementById('modeToggle');
const onboarding = document.getElementById('onboarding');
const startOnboarding = document.getElementById('startOnboarding');
const alertSound = document.getElementById('alertSound');

let totalSeconds = 25 * 60;
let remainingSeconds = totalSeconds;
let timerInterval = null;

function formatTime(sec) {
    let m = Math.floor(sec / 60);
    let s = sec % 60;
    return `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
}

function updateTimer() {
    timerDisplay.textContent = formatTime(remainingSeconds);
    let percent = ((totalSeconds - remainingSeconds) / totalSeconds) * 100;
    progress.style.width = percent + '%';
}

function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        if (remainingSeconds > 0) {
            remainingSeconds--;
            updateTimer();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alertSound.play();
            alert("Time's up!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    remainingSeconds = totalSeconds;
    updateTimer();
    clearInterval(timerInterval);
    timerInterval = null;
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

modeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
});

startOnboarding.addEventListener('click', () => {
    onboarding.style.display = 'none';
});

updateTimer();
