const USER_IMAGES = {
  img1: "image1.jpeg",
  img2: "image2.jpeg",
  img3: "image3.jpeg",
  img4: "image4.jpeg",
  img5: "image5.jpeg",
  img6: "image6.jpeg"
};

const CUSTOM_SONG_URL = "audio.mpeg";  // Replace with your custom song URL

// Apply images
document.getElementById('img1').src = USER_IMAGES.img1;
document.getElementById('img2').src = USER_IMAGES.img2;
document.getElementById('img3').src = USER_IMAGES.img3;
document.getElementById('img4').src = USER_IMAGES.img4;
document.getElementById('img5').src = USER_IMAGES.img5;
document.getElementById('img6').src = USER_IMAGES.img6;

const FRIEND_NAME = "Chandhu";

// =============== STARTUP TIMER ===============
let startupSeconds = 5;
const startupOverlay = document.getElementById('startupOverlay');
const mainContent = document.getElementById('mainContent');
const startupTimerSpan = document.getElementById('startupTimer');

let startupInterval = setInterval(() => {
  startupSeconds--;
  if (startupTimerSpan) startupTimerSpan.innerText = startupSeconds;
  if (startupSeconds <= 0) {
    clearInterval(startupInterval);
    startupOverlay.style.opacity = '0';
    setTimeout(() => {
      startupOverlay.style.display = 'none';
      if (mainContent) mainContent.style.opacity = '1';
    }, 800);
  }
}, 1000);

// =============== CREATE FLOATING STARS ===============
function createFloatingStars() {
  const starsContainer = document.getElementById('floatingStars');
  if (!starsContainer) return;
  for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.innerHTML = ['★', '☆', '✧', '✦'][Math.floor(Math.random() * 4)];
    star.style.left = Math.random() * 100 + '%';
    star.style.animationDuration = 5 + Math.random() * 10 + 's';
    star.style.animationDelay = Math.random() * 10 + 's';
    star.style.fontSize = 8 + Math.random() * 12 + 'px';
    star.style.opacity = 0.3 + Math.random() * 0.5;
    starsContainer.appendChild(star);
  }
}

// =============== HANGING LIGHTS ===============
function generateHangingLights() {
  const container = document.getElementById('hangingLights');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 18; i++) {
    const light = document.createElement('div');
    light.classList.add('light-item');
    container.appendChild(light);
  }
}

// =============== IMAGE CLICK ENLARGE ===============
function setupImagePreview() {
  const images = document.querySelectorAll('.gallery-img');
  images.forEach(img => {
    img.addEventListener('click', () => {

    });
  });
}

// =============== BACKGROUND MUSIC ===============
let bgMusic = null;
let isMuted = false;
let cakeCut = false;
let countdownActive = false;
let countdownInterval = null;

const cutBtn = document.getElementById('cutCakeBtn');
const timerDisplayDiv = document.getElementById('timerDisplay');
const greetingDiv = document.getElementById('greetingMessage');
const muteBtn = document.getElementById('muteBtn');

// Create audio element with the song
function initAudio() {
  if (!bgMusic) {
    bgMusic = new Audio(CUSTOM_SONG_URL);
    bgMusic.loop = true;
    bgMusic.volume = 0.7;
    bgMusic.preload = "auto";
    console.log("Audio initialized with:", CUSTOM_SONG_URL);
  }
  return bgMusic;
}

// Toggle mute/unmute
function toggleMute() {
  if (!bgMusic) {
    initAudio();
  }

  if (!isMuted) {
    if (bgMusic && !bgMusic.paused) {
      bgMusic.pause();
    }
    isMuted = true;
    if (muteBtn) muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    console.log("Music muted");
  } else {
    if (cakeCut) {
      bgMusic.play().catch(e => console.log("Playback error:", e));
      isMuted = false;
      if (muteBtn) muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
      console.log("Music unmuted");
    } else {
      isMuted = false;
      if (muteBtn) muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
  }
}

if (muteBtn) muteBtn.addEventListener('click', toggleMute);

// Celebration sound effect
function playCelebrationSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    oscillator.connect(gain);
    gain.connect(audioCtx.destination);
    oscillator.frequency.value = 880;
    gain.gain.value = 0.2;
    oscillator.start();
    gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.8);
    oscillator.stop(audioCtx.currentTime + 0.8);
  } catch(e) { 
    console.log("Sound effect fallback"); 
  }
}

// =============== CANVAS FIREWORKS EFFECTS ===============
const canvas = document.getElementById('fireworksCanvas');
let ctx = canvas ? canvas.getContext('2d') : null;
let width, height;
let particles = [];
let fountainParticles = [];
let confettiParticles = [];
let fireworkIntensity = 1;

function resizeCanvas() {
  if (!canvas) return;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
}
window.addEventListener('resize', resizeCanvas);
if (canvas) resizeCanvas();

class Particle {
  constructor(x, y, vx, vy, color, size, life) {
    this.x = x; this.y = y; this.vx = vx; this.vy = vy;
    this.color = color;
    this.size = size;
    this.life = life;
    this.maxLife = life;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.1;
    this.life -= 2;
    return this.life > 0;
  }
  draw(ctx) {
    ctx.globalAlpha = Math.min(1, this.life / this.maxLife);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function createFirework(x, y, colorSeed = null) {
  const colors = ['#ff4d4d', '#ffcc33', '#ff66cc', '#66ff66', '#33ccff', '#ffaa44', '#ff6b6b', '#feca57'];
  const col = colorSeed || colors[Math.floor(Math.random() * colors.length)];
  const count = 20 + Math.floor(Math.random() * 20) * fireworkIntensity;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed - 1.5;
    particles.push(new Particle(x, y, vx, vy, col, 3 + Math.random() * 3, 70 + Math.random() * 40));
  }
}

function addFountainCrackers() {
  for (let i = 0; i < 6; i++) {
    const x = width * (0.2 + Math.random() * 0.6);
    const y = height - 8;
    const vx = (Math.random() - 0.5) * 3.5;
    const vy = -4 - Math.random() * 7;
    fountainParticles.push(new Particle(x, y, vx, vy, `hsl(${Math.random() * 60 + 20}, 85%, 60%)`, 4, 65));
  }
}

function addConfettiBlast() {
  for (let i = 0; i < 200; i++) {
    const x = width / 2 + (Math.random() - 0.5) * 400;
    const y = height / 2 - 80;
    const vx = (Math.random() - 0.5) * 9;
    const vy = (Math.random() - 2) * 12;
    confettiParticles.push(new Particle(x, y, vx, vy, `hsl(${Math.random() * 360}, 100%, 65%)`, 5 + Math.random() * 5, 90 + Math.random() * 70));
  }
}

function animateEffects() {
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  particles = particles.filter(p => p.update());
  fountainParticles = fountainParticles.filter(p => p.update());
  confettiParticles = confettiParticles.filter(p => p.update());
  particles.forEach(p => p.draw(ctx));
  fountainParticles.forEach(p => p.draw(ctx));
  confettiParticles.forEach(p => p.draw(ctx));

  if (Math.random() < 0.05 * fireworkIntensity) {
    createFirework(Math.random() * width, Math.random() * height * 0.6 + 30);
  }
  if (Math.random() < 0.35) addFountainCrackers();
  requestAnimationFrame(animateEffects);
}
if (canvas && ctx) animateEffects();

// =============== BALLOONS ===============
let balloonContainer = null;
let balloonSpawnInterval = null;

function createBalloons() {
  balloonContainer = document.createElement('div');
  balloonContainer.style.position = 'fixed';
  balloonContainer.style.top = '0';
  balloonContainer.style.left = '0';
  balloonContainer.style.width = '100%';
  balloonContainer.style.height = '100%';
  balloonContainer.style.pointerEvents = 'none';
  balloonContainer.style.zIndex = '1';
  document.body.appendChild(balloonContainer);
  const colors = ['#ff5e7e', '#ffb347', '#6c5ce7', '#00cec9', '#fd79a8', '#fdcb6e', '#a29bfe'];

  function addBalloon(speedMultiplier = 1) {
    if (balloonContainer.childElementCount >= 5) return;
    const balloon = document.createElement('div');
    const size = 30 + Math.random() * 25;
    const leftPos = Math.random() * (window.innerWidth - 70);
    const color = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.position = 'absolute';
    balloon.style.bottom = '-60px';
    balloon.style.left = leftPos + 'px';
    balloon.style.width = size + 'px';
    balloon.style.height = size * 1.2 + 'px';
    balloon.style.background = color;
    balloon.style.borderRadius = '50%';
    balloon.style.boxShadow = 'inset -5px -5px 10px rgba(0,0,0,0.2), 0 6px 12px rgba(0,0,0,0.2)';
    const string = document.createElement('div');
    string.style.position = 'absolute';
    string.style.width = '2px';
    string.style.height = '30px';
    string.style.backgroundColor = '#b87c4f';
    string.style.bottom = '-28px';
    string.style.left = '50%';
    balloon.appendChild(string);
    balloonContainer.appendChild(balloon);
    let speed = (1 + Math.random() * 1.5) * speedMultiplier;
    let posY = 0;
    function animateBalloon() {
      if (!balloon.parentNode) return;
      posY += speed;
      balloon.style.transform = `translateY(-${posY}px)`;
      if (posY > window.innerHeight + 200) balloon.remove();
      else requestAnimationFrame(animateBalloon);
    }
    requestAnimationFrame(animateBalloon);
  }

  window.startBalloonCelebration = function(duration = 5000) {
    if (balloonSpawnInterval) clearInterval(balloonSpawnInterval);
    balloonContainer.replaceChildren();

    for (let i = 0; i < 8; i++) {
      setTimeout(() => addBalloon(2.2), i * 180);
    }
    balloonSpawnInterval = setInterval(() => addBalloon(2.2), 350);

    setTimeout(() => {
      if (balloonSpawnInterval) {
        clearInterval(balloonSpawnInterval);
        balloonSpawnInterval = null;
      }
      balloonContainer.replaceChildren();
    }, duration);
  };
}

// =============== 🔥 REMOVE CANDLE FLAMES FUNCTION ===============
function removeCandleFlames() {
  const flames = document.querySelectorAll('.flame');
  flames.forEach(flame => {
    flame.style.transition = 'opacity 0.4s ease-out';
    flame.style.opacity = '0';
    setTimeout(() => {
      if (flame.parentNode) {
        flame.style.display = 'none';
      }
    }, 500);
  });

  const wicks = document.querySelectorAll('.wick');
  wicks.forEach(wick => {
    wick.style.opacity = '0.5';
  });

  console.log("🕯️ Candles turned OFF! Flames removed.");
}

// =============== HIDE CUT CAKE BUTTON ===============
function hideCutCakeButton() {
  if (cutBtn) {
    // Add fade out animation
    cutBtn.style.transition = 'opacity 0.5s ease, transform 0.3s ease';
    cutBtn.style.opacity = '0';
    cutBtn.style.transform = 'scale(0.8)';

    // Remove button after animation
    setTimeout(() => {
      if (cutBtn) {
        cutBtn.style.display = 'none';
      }
    }, 500);

    console.log("🔪 Cut Cake button hidden!");
  }
}

// =============== CUT CAKE ACTION ===============
function cutCakeAction() {
  if (cakeCut || countdownActive) return;

  // Initialize audio
  initAudio();

  countdownActive = true;
  let countdownValue = 5;

  // Disable and style button during countdown
  if (cutBtn) {
    cutBtn.classList.add('disabled-btn');
    cutBtn.style.pointerEvents = 'none';
  }

  if (timerDisplayDiv) timerDisplayDiv.innerText = `🎉 Cutting in ${countdownValue}s... 🎉`;

  countdownInterval = setInterval(() => {
    countdownValue--;
    if (countdownValue <= 0) {
      clearInterval(countdownInterval);
      executeCut();
    } else {
      if (timerDisplayDiv) timerDisplayDiv.innerText = `✂️ Cutting in ${countdownValue}s ✂️`;
    }
  }, 1000);
}

function executeCut() {
  cakeCut = true;
  countdownActive = false;
  if (window.startBalloonCelebration) {
    window.startBalloonCelebration(5000);
  }

  // 🔥 TURN OFF CANDLES - REMOVE FLAMES 🔥
  removeCandleFlames();

  // 🎯 HIDE THE CUT CAKE BUTTON
  hideCutCakeButton();

  if (timerDisplayDiv) timerDisplayDiv.innerText = '🎂 Cake Cut! Let the Celebration Begin! 🎂';

  // Shake cake animation
  const cakeDiv = document.querySelector('.cake-container');
  if (cakeDiv) {
    cakeDiv.style.animation = 'shakeCake 0.5s ease';
    setTimeout(() => {
      if (cakeDiv) cakeDiv.style.animation = '';
    }, 500);
  }

  // Update greeting message
  if (greetingDiv) {
    greetingDiv.innerHTML = `🎈🎉 Happy Birthday ${FRIEND_NAME}! 🎉🎈<br>🎂 May all your wishes come true! 🎂`;
  }

  // Celebration effects
  addConfettiBlast();
  fireworkIntensity = 3.0;
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      if (width && height) createFirework(Math.random() * width, Math.random() * height * 0.7);
    }, i * 100);
  }

  // PLAY THE SONG
  console.log("🎂 Playing birthday song now! 🎵");
  if (bgMusic) {
    bgMusic.currentTime = 0;
    bgMusic.play().then(() => {
      console.log("✅ Song playing successfully!");
    }).catch(err => {
      console.error("❌ Song playback failed:", err);
      setTimeout(() => {
        if (bgMusic && cakeCut) {
          bgMusic.play().catch(e => console.log("Retry failed:", e));
        }
      }, 100);
    });
  }

  // Play celebration sound

  // Add floating congratulations
  showFloatingCongratulations();
}

// Additional fun: floating "Happy Birthday" messages after cutting
function showFloatingCongratulations() {
  const messages = ["🎉 HAPPY BIRTHDAY! 🎉", "🎂 YOU ROCK! 🎂", "✨ CHEERS! ✨", "🎈 PARTY TIME! 🎈", "💖 BEST DAY EVER! 💖"];
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const msgDiv = document.createElement('div');
      msgDiv.innerText = messages[Math.floor(Math.random() * messages.length)];
      msgDiv.style.position = 'fixed';
      msgDiv.style.left = Math.random() * 80 + 10 + '%';
      msgDiv.style.top = Math.random() * 70 + 15 + '%';
      msgDiv.style.fontSize = 24 + Math.random() * 32 + 'px';
      msgDiv.style.fontWeight = 'bold';
      msgDiv.style.color = `hsl(${Math.random() * 360}, 100%, 65%)`;
      msgDiv.style.textShadow = '0 0 10px gold';
      msgDiv.style.zIndex = '2000';
      msgDiv.style.pointerEvents = 'none';
      msgDiv.style.fontFamily = 'cursive';
      msgDiv.style.whiteSpace = 'nowrap';
      msgDiv.style.animation = 'floatUpFade 2s ease-out forwards';
      document.body.appendChild(msgDiv);
      setTimeout(() => msgDiv.remove(), 2000);
    }, i * 150);
  }
}

// Add CSS animations if not already present
if (!document.querySelector('#dynamicCandleStyles')) {
  const styleSheet = document.createElement('style');
  styleSheet.id = 'dynamicCandleStyles';
  styleSheet.textContent = `
    @keyframes floatUpFade {
      0% { opacity: 1; transform: translateY(0) scale(0.8); }
      100% { opacity: 0; transform: translateY(-100px) scale(1.2); }
    }
    @keyframes shakeCake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      75% { transform: translateX(6px); }
    }
    .disabled-btn {
      opacity: 0.7;
      cursor: wait !important;
      transform: scale(0.98);
    }
    .flame {
      transition: opacity 0.4s ease-out, transform 0.2s;
    }
  `;
  document.head.appendChild(styleSheet);
}

// =============== INITIALIZATION ===============
function init() {
  generateHangingLights();
  createFloatingStars();
  createBalloons();
  setupImagePreview();
  if (cutBtn) cutBtn.addEventListener('click', cutCakeAction);

  // Preload audio
  initAudio();
  console.log("✨ Ready! Click 'Cut the Cake' to start celebration — button will disappear after cutting! ✨");
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}