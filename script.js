
function startLab() {
    document.getElementById("message").textContent =
        "Welcome to Jagnoor Physics Lab!";
}

function updateCountdown() {
  // February 17, 2027 at midnight
  const examDate = new Date(2027, 1, 17, 0, 0, 0);
  const now = new Date();

  let difference = examDate - now;

  if (difference <= 0) {
    document.querySelector(".countdown-grid").innerHTML =
      "EXAM DAY HAS ARRIVED!";
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
