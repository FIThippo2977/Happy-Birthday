// ── CONFETTI ──
const confettiColors = ['#FF6FA8','#F5C842','#3DD6C8','#a855f7','#5DBB8B','#FFD6E7','#ff9800'];
const confettiWrapper = document.getElementById('confetti');

function createConfetti() {
  for (let i = 0; i < 55; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.top = '-10px';
    c.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    c.style.animationDuration = (Math.random() * 4 + 3) + 's';
    c.style.animationDelay = (Math.random() * 6) + 's';
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    c.style.width = (Math.random() * 6 + 6) + 'px';
    c.style.height = (Math.random() * 8 + 10) + 'px';
    confettiWrapper.appendChild(c);
  }
}
createConfetti();

// ── PETAL RAIN ──
const petalRain = document.getElementById('petalRain');
const petalEmojis = ['🌸','🌺','✨','💗','🌷'];

function createPetals() {
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (Math.random() * 6 + 5) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.fontSize = (Math.random() * 0.8 + 1) + 'rem';
    petalRain.appendChild(p);
  }
}
createPetals();

// ── SPARKLE ON CLICK ──
document.addEventListener('click', (e) => {
  const emojis = ['✨','💗','🌸','⭐','💫'];
  const el = document.createElement('div');
  el.className = 'sparkle';
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = (e.clientX - 12) + 'px';
  el.style.top  = (e.clientY - 12) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 850);
});

// ── SCROLL TO NEXT SECTION ──
function scrollToNext() {
  document.getElementById('wishes').scrollIntoView({ behavior: 'smooth' });
}

// ── FOOD CAROUSEL ──
let currentFood = 0;
const foodItems = document.querySelectorAll('.food-item');
const dots = document.querySelectorAll('.dot');

function goToFood(idx) {
  foodItems[currentFood].classList.remove('active');
  foodItems[currentFood].style.transform = 'translateX(-40px)';
  dots[currentFood].classList.remove('active');

  currentFood = (idx + foodItems.length) % foodItems.length;

  foodItems[currentFood].style.transform = 'translateX(40px)';
  setTimeout(() => {
    foodItems[currentFood].classList.add('active');
    foodItems[currentFood].style.transform = '';
  }, 30);
  dots[currentFood].classList.add('active');
}

function changeFood(dir) {
  goToFood(currentFood + dir);
}

// Auto-advance food every 3.5s
setInterval(() => changeFood(1), 3500);

// ── DRAMA MOOD PICKER ──
function pickMood(el, msg) {
  document.querySelectorAll('.drama-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');

  const result = document.getElementById('moodResult');
  result.textContent = msg;
  result.classList.add('show');
}

// ── CAKE CANDLES ──
let blownCount = 0;
const totalCandles = 5;
const wishMessages = [
  "Keep going... ✨",
  "Two down! You're on fire 🔥 (literally)",
  "Halfway there! 💗",
  "Almost! One more to go 🌸",
  "🎉 Happy Birthday, Pinky! Wishing you all the joy, drama, and pani puri in the world! 💗🥙🎂"
];

function blowCandle(el) {
  if (el.classList.contains('blown')) return;
  el.classList.add('blown');
  blownCount++;
  const msg = document.getElementById('wishMsg');
  msg.style.opacity = 0;
  setTimeout(() => {
    msg.textContent = wishMessages[blownCount - 1];
    msg.style.opacity = 1;
  }, 300);

  if (blownCount === totalCandles) {
    setTimeout(launchCelebration, 500);
  }
}

function launchCelebration() {
  // Burst of extra confetti
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.top = '0px';
    c.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    c.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
    c.style.animationDelay = (Math.random() * 0.5) + 's';
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confettiWrapper.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}

// ── INTERSECTION OBSERVER for subtle reveal ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section, .cards-section, .cake-section').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});
