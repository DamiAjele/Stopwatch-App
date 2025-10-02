// Toggle Light and Dark Mode
const toggleBtn = document.querySelector(".toggleBtn");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});

// play/pause
const timeDisplay = document.querySelector(".time-display");
const playPauseBtn = document.querySelector(".startStop");
const progressHand = document.querySelector(".progress-hand");

let timer = null;
let seconds = 0;
let running = false; // track play/pause state

// Function to format time
function formatTime(sec) {
  let hrs = Math.floor(sec / 3600);
  let mins = Math.floor((sec % 3600) / 60);
  let secs = sec % 60;

  return (
    String(hrs).padStart(2, "0") +
    ":" +
    String(mins).padStart(2, "0") +
    ":" +
    String(secs).padStart(2, "0")
  );
}

// Function to update stopwatch
function updateStopwatch() {
  seconds++;
  timeDisplay.textContent = formatTime(seconds);

  // Each second = 6° (360° / 60s)
  let rotation = (seconds % 60) * 6;
  progressHand.style.transform = `rotate(${rotation}deg)`;
}

// Play/Pause button handler
playPauseBtn.addEventListener("click", () => {
  if (!running) {
    // Start
    timer = setInterval(updateStopwatch, 1000);
    playPauseBtn.innerHTML = `<i class="fa fa-pause"></i>`; // swap icon
    running = true;
  } else {
    // Pause
    clearInterval(timer);
    playPauseBtn.innerHTML = `<i class="fa fa-play"></i>`; // swap back
    running = false;
  }
});

// reset
resetBtn = document.querySelector(".reset");
resetBtn.addEventListener("click", () => {
  seconds = 0;
  timeDisplay.textContent = "00:00:00";
  hand.style.transform = "rotate(0deg)";
  lapsList.innerHTML = ""; // clear laps
});

// stop
stopBtn = document.querySelector(".stop");
stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  running = false;
  seconds = 0;
  timeDisplay.textContent = "00:00:00";
  hand.style.transform = "rotate(0deg)";
  playPauseBtn.innerHTML = `<i class="fa fa-play"></i>`;
});

// lap
lapBtn = document.querySelector(".lap");
const lapsList = document.getElementById("lapsList");
lapBtn.addEventListener("click", () => {
  if (running) {
    const li = document.createElement("li");
    li.textContent = formatTime(seconds);
    lapsList.appendChild(li);
  }
});
