// ==========================================
//  EXAM COUNTDOWN TIMER
//  Target date: December 15, 2025 (00:00:00)
// ==========================================

// Set your exam date here (Month Day, Year HH:MM:SS)
const targetDate = new Date("December 15, 2025 00:00:00").getTime();

// Grab DOM elements
const daysEl    = document.getElementById("days");
const hoursEl   = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// Helper: pad single digits with leading zero
function pad(num) {
  return num < 10 ? "0" + num : num;
}

// Core countdown function
function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  // If the countdown is finished
  if (distance < 0) {
    daysEl.textContent    = "00";
    hoursEl.textContent   = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    clearInterval(timerInterval);
    return;
  }

  // Time calculations
  const days    = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Update the DOM
  daysEl.textContent    = pad(days);
  hoursEl.textContent   = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

// Run immediately, then every second
updateCountdown();
const timerInterval = setInterval(updateCountdown, 1000);
