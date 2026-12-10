const form = document.getElementById('countdown-form');
const targetInput = document.getElementById('target-date');
const statusMessage = document.getElementById('status-message');

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let countdownInterval;
// Haetaan tallennettu kohdeaika selaimen muistista
let savedTarget = localStorage.getItem('countdownTarget');

if (savedTarget) {
  targetInput.value = savedTarget;
  startCountdown(new Date(savedTarget).getTime());
}

function formatNumber(num) {
  return num < 10 ? `0${num}` : num;
}

function startCountdown(targetTime) {
  // Tyhjennetään mahdollinen vanha ajastin ennen uuden käynnistämistä
  clearInterval(countdownInterval);
  statusMessage.textContent = '';

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetTime - now;

    if (distance <= 0) {
      clearInterval(countdownInterval);
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      statusMessage.textContent = 'Aika on täynnä!';
      localStorage.removeItem('countdownTarget');
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = formatNumber(days);
    hoursEl.textContent = formatNumber(hours);
    minutesEl.textContent = formatNumber(minutes);
    secondsEl.textContent = formatNumber(seconds);
  }

  // Päivitetään heti kerran, ettei ruudulla näy sekunnin viivettä
  updateTimer();
  // Päivitetään sekunnin (1000 ms) välein
  countdownInterval = setInterval(updateTimer, 1000);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const selectedDate = targetInput.value;
  
  if (selectedDate) {
    localStorage.setItem('countdownTarget', selectedDate);
    startCountdown(new Date(selectedDate).getTime());
  }
});