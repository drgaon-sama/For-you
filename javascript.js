/* ==========================================================================
   CUSTOMIZATION CONFIG — EDIT THESE VALUES TO PERSONALIZE YOUR WEBSITE
   ========================================================================== */
const CONFIG = {
  herName: "Tingu Badmas", // <-- Replace with your girlfriend's name
  yourName: "Billu Badmas", // <-- Replace with your name
  loveLetterText: `Happy Birthday, my love.

Sometimes I pause and wonder what I did right to have someone as extraordinary as you walk into my life. From our smallest everyday conversations to the quiet moments where words aren't even needed, you have turned ordinary days into my favorite memories.

Thank you for your warmth, your patience, your laughter, and the gentle way you make everything feel like home. On your birthday today, I hope you feel even a fraction of the happiness and love you bring into my world every single day.

No matter where life takes us next, I promise to always stand beside you, celebrate your dreams, and choose you—today and always.`
};

/* ==========================================================================
   DOM ELEMENTS
   ========================================================================== */
const openingScreen = document.getElementById("opening-screen");
const startSurpriseBtn = document.getElementById("start-surprise-btn");
const mainExperience = document.getElementById("main-experience");

const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");

const herNameDisplay = document.getElementById("her-name-display");
const envelopeWrapper = document.getElementById("envelope-wrapper");
const letterPaper = document.getElementById("letter-paper");
const typedLetterBody = document.getElementById("typed-letter-body");
const letterSignature = document.getElementById("letter-signature");

const finalSurpriseBtn = document.getElementById("final-surprise-btn");
const finalMessageBox = document.getElementById("final-message-box");

/* ==========================================================================
   1. APPLY PERSONALIZED NAMES ON LOAD
   ========================================================================== */
function applyPersonalization() {
  if (herNameDisplay) {
    herNameDisplay.textContent = CONFIG.herName;
  }
  const envelopeLabel = document.querySelector(".envelope-label");
  if (envelopeLabel) {
    envelopeLabel.textContent = `For ${CONFIG.herName}`;
  }
  const letterSalutation = document.querySelector(".letter-salutation");
  if (letterSalutation) {
    letterSalutation.textContent = `My Dearest ${CONFIG.herName},`;
  }
  const signatureName = document.querySelector(".signature-name");
  if (signatureName) {
    signatureName.textContent = CONFIG.yourName;
  }
}

/* ==========================================================================
   2. MUSIC PLAYER CONTROLS (NO AUTOPLAY BEFORE USER INTERACTION)
   ========================================================================== */
let isPlaying = false;

function playMusic() {
  if (!bgMusic) return;
  bgMusic
    .play()
    .then(() => {
      isPlaying = true;
      musicToggle.classList.add("playing");
      musicLabel.textContent = "Pause Music";
    })
    .catch(() => {
      // If music.mp3 is missing or blocked, keep UI graceful without console errors
      isPlaying = false;
      musicToggle.classList.remove("playing");
      musicLabel.textContent = "Play Music";
    });
}

function pauseMusic() {
  if (!bgMusic) return;
  bgMusic.pause();
  isPlaying = false;
  musicToggle.classList.remove("playing");
  musicLabel.textContent = "Play Music";
}

musicToggle.addEventListener("click", () => {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
});

/* ==========================================================================
   3. AMBIENT CANVAS: TWINKLING STARS, FLOATING HEARTS & CONFETTI BURST
   ========================================================================== */
const canvas = document.getElementById("ambient-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

// Create subtle stars
const stars = Array.from({ length: Math.min(90, Math.floor(width / 14)) }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  radius: Math.random() * 1.5 + 0.4,
  alpha: Math.random(),
  speed: Math.random() * 0.015 + 0.005
}));

// Create gentle floating hearts
const hearts = Array.from({ length: 16 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  size: Math.random() * 10 + 8,
  speedY: Math.random() * 0.45 + 0.2,
  drift: Math.random() * 0.6 - 0.3,
  alpha: Math.random() * 0.28 + 0.08
}));

// Confetti particle pool
let confetti = [];

function launchConfetti(count = 110) {
  const colors = ["#f4c2c2", "#e8a598", "#dfbe89", "#ffffff", "#d96b86"];
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: width / 2 + (Math.random() - 0.5) * 180,
      y: height * 0.45,
      vx: (Math.random() - 0.5) * 11,
      vy: Math.random() * -11 - 3,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.15,
      alpha: 1
    });
  }
}

function drawHeart(x, y, size, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 20, size / 20);
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(0, 0, -10, 0, -10, 6);
  ctx.bezierCurveTo(-10, 12, 0, 16, 0, 20);
  ctx.bezierCurveTo(0, 16, 10, 12, 10, 6);
  ctx.bezierCurveTo(10, 0, 0, 0, 0, 6);
  ctx.fillStyle = `rgba(232, 165, 152, ${alpha})`;
  ctx.fill();
  ctx.restore();
}

function animateCanvas() {
  ctx.clearRect(0, 0, width, height);

  // Draw twinkling stars
  for (const star of stars) {
    star.alpha += star.speed;
    if (star.alpha > 1 || star.alpha < 0.15) star.speed *= -1;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 245, 240, ${star.alpha})`;
    ctx.fill();
  }

  // Draw floating hearts
  for (const h of hearts) {
    h.y -= h.speedY;
    h.x += Math.sin(h.y * 0.01) * 0.35 + h.drift * 0.2;
    if (h.y < -30) {
      h.y = height + 30;
      h.x = Math.random() * width;
    }
    drawHeart(h.x, h.y, h.size, h.alpha);
  }

  // Draw active confetti
  for (let i = confetti.length - 1; i >= 0; i--) {
    const p = confetti[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.24; // gravity
    p.vx *= 0.99;
    p.rotation += p.rotSpeed;
    p.alpha -= 0.008;

    if (p.alpha <= 0 || p.y > height + 30) {
      confetti.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  }

  requestAnimationFrame(animateCanvas);
}

animateCanvas();

/* ==========================================================================
   4. OPENING SCREEN -> BIRTHDAY REVEAL TRANSITION
   ========================================================================== */
startSurpriseBtn.addEventListener("click", () => {
  openingScreen.classList.add("fade-out");
  musicToggle.classList.remove("hidden");
  playMusic();

  setTimeout(() => {
    openingScreen.classList.add("hidden");
    mainExperience.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
    launchConfetti(130);
    observeScrollElements();
  }, 750);
});

/* ==========================================================================
   5. SCROLL REVEAL OBSERVER
   ========================================================================== */
function observeScrollElements() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. INTERACTIVE REASON CARDS (FLIP ON CLICK OR KEYBOARD)
   ========================================================================== */
document.querySelectorAll(".reason-card").forEach((card) => {
  const toggleCard = () => {
    const isFlipped = card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", String(isFlipped));
  };

  card.addEventListener("click", toggleCard);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard();
    }
  });
});

/* ==========================================================================
   7. LOVE LETTER ENVELOPE & TYPEWRITER REVEAL
   ========================================================================== */
let letterOpened = false;

function openLoveLetter() {
  if (letterOpened) return;
  letterOpened = true;

  envelopeWrapper.classList.add("opened");

  setTimeout(() => {
    letterPaper.classList.remove("hidden");
    letterPaper.scrollIntoView({ behavior: "smooth", block: "center" });
    typeWriterEffect(CONFIG.loveLetterText, typedLetterBody, 26);
  }, 550);
}

function typeWriterEffect(text, container, speed) {
  let index = 0;
  container.textContent = "";

  function typeNext() {
    if (index < text.length) {
      container.textContent += text.charAt(index);
      index++;
      setTimeout(typeNext, speed);
    } else {
      container.classList.add("done");
      letterSignature.classList.remove("hidden");
    }
  }

  typeNext();
}

envelopeWrapper.addEventListener("click", openLoveLetter);
envelopeWrapper.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openLoveLetter();
  }
});

/* ==========================================================================
   8. FINAL SURPRISE BUTTON
   ========================================================================== */
finalSurpriseBtn.addEventListener("click", () => {
  finalMessageBox.classList.remove("hidden");
  finalSurpriseBtn.style.display = "none";
  launchConfetti(140);
  finalMessageBox.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Initialize customized names immediately
applyPersonalization();
