// =============================================
// JYOTHIKA SURPRISE WEBSITE - script.js
// =============================================

// =============================================
// HTML5 AUDIO PLAYER — local MP3
// =============================================
let musicPlaying = false;

function startMusic() {
  const audio = document.getElementById("bgMusic");
  const bar = document.getElementById("musicBar");
  bar.classList.add("visible");
  audio.volume = 0.8;

  const tryPlay = audio.play();
  if (tryPlay !== undefined) {
    tryPlay.then(() => {
      musicPlaying = true;
      updateMusicUI();
    }).catch(() => {
      // Autoplay blocked — show paused state, tap bar to start
      musicPlaying = false;
      updateMusicUI();
      // one-time click anywhere to unlock audio
      document.addEventListener("click", function unlock() {
        audio.play();
        musicPlaying = true;
        updateMusicUI();
        document.removeEventListener("click", unlock);
      }, { once: true });
    });
  }
}

function toggleMusic() {
  const audio = document.getElementById("bgMusic");
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
  } else {
    audio.play();
    musicPlaying = true;
  }
  updateMusicUI();
}

function updateMusicUI() {
  const bars = document.getElementById("musicBars");
  const icon = document.getElementById("musicIcon");
  if (musicPlaying) {
    bars.classList.remove("paused");
    bars.style.display = "flex";
    icon.classList.remove("show");
  } else {
    bars.classList.add("paused");
    icon.classList.add("show");
  }
}

function showMusicBarLight() {
  document.getElementById("musicBar").classList.add("light");
}
function showMusicBarDark() {
  document.getElementById("musicBar").classList.remove("light");
}

// ---- PHOTO LIST ----
// Add your image filenames here inside the images/ folder
const photos = [
  "images/photo1.jpg.jpeg",
  "images/photo2.jpg.jpeg",
  "images/photo3.jpg.jpeg",
  "images/photo4.jpg.jpeg",
  "images/photo5.jpg.jpeg",
  "images/photo6.jpg.jpeg",
];

// Caption eyebrow text per photo — change these to anything you like!
const captions = [
  "memory one",
  "memory two",
  "memory three",
  "memory four",
  "memory five",
  "memory six",
];

let currentPhotoIndex = 0;
let sparkleRafId = null;

// =============================================
// SCREEN HELPERS
// =============================================
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(id);
  if (el) el.classList.add("active");
}

// =============================================
// SCREEN 1 — Aurora nebula background
// =============================================
(function initAurora() {
  const canvas = document.getElementById("auroraCanvas");
  const ctx = canvas.getContext("2d");
  let w, h, t = 0;

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  // Soft orbs that drift slowly — creates the aurora feel
  const orbs = [
    { x: 0.2, y: 0.35, r: 0.38, hue: 320, phase: 0 },
    { x: 0.8, y: 0.6,  r: 0.32, hue: 340, phase: 1.2 },
    { x: 0.5, y: 0.5,  r: 0.28, hue: 290, phase: 2.4 },
    { x: 0.15, y: 0.75, r: 0.22, hue: 350, phase: 0.8 },
    { x: 0.85, y: 0.25, r: 0.2, hue: 310, phase: 3.0 },
  ];

  function draw() {
    ctx.clearRect(0, 0, w, h);
    t += 0.004;

    orbs.forEach(orb => {
      const cx = (orb.x + Math.sin(t * 0.7 + orb.phase) * 0.12) * w;
      const cy = (orb.y + Math.cos(t * 0.5 + orb.phase) * 0.09) * h;
      const r  = orb.r * Math.min(w, h) * (0.9 + Math.sin(t + orb.phase) * 0.1);
      const alpha = 0.07 + Math.sin(t * 0.8 + orb.phase) * 0.025;

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, `hsla(${orb.hue}, 90%, 65%, ${alpha})`);
      grad.addColorStop(0.5, `hsla(${orb.hue + 20}, 80%, 50%, ${alpha * 0.5})`);
      grad.addColorStop(1, `hsla(${orb.hue}, 70%, 40%, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

// =============================================
// SCREEN 1 — Falling petals on dark bg
// =============================================
(function initScreen1Petals() {
  const canvas = document.getElementById("petals1");
  const ctx = canvas.getContext("2d");
  let w, h, particles = [];

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  function randomPetal() {
    return {
      x: Math.random() * w, y: -20,
      size: 3 + Math.random() * 7,
      speedY: 0.5 + Math.random() * 1.0,
      speedX: (Math.random() - 0.5) * 0.7,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.035,
      alpha: 0.3 + Math.random() * 0.5,
      color: ["#f48fb1","#f06292","#e91e63","#fce4ec","#f8bbd0","#ff80ab","rgba(255,255,255,0.6)"][Math.floor(Math.random()*7)],
    };
  }

  for (let i = 0; i < 50; i++) { const p = randomPetal(); p.y = Math.random() * h; particles.push(p); }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    if (Math.random() < 0.35) particles.push(randomPetal());
    particles = particles.filter(p => p.y < h + 20);
    particles.forEach(p => {
      p.y += p.speedY; p.x += p.speedX; p.rotation += p.rotSpeed;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

// =============================================
// GO TO SCREEN 2 — Petal Heart
// =============================================
function goTo2() { showScreen("screen2"); startPetalHeart(); }

function startPetalHeart() {
  const canvas = document.getElementById("petalCanvas");
  const ctx = canvas.getContext("2d");
  let w, h;

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  function heartPoint(t) {
    const scale = Math.min(w, h) * 0.28;
    const cx = w / 2, cy = h / 2 - 20;
    return {
      x: cx + scale * 16 * Math.pow(Math.sin(t), 3) / 16,
      y: cy - scale * (13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t)) / 16
    };
  }

  const heartPositions = [];
  for (let i = 0; i < 120; i++) heartPositions.push(heartPoint((i / 120) * Math.PI * 2));

  const petals = heartPositions.map(target => ({
    x: Math.random() * w, y: Math.random() * h,
    tx: target.x, ty: target.y,
    size: 5 + Math.random() * 6,
    rotation: Math.random() * Math.PI * 2,
    color: ["#f48fb1","#f06292","#e91e63","#fce4ec","#f8bbd0","#ff80ab"][Math.floor(Math.random()*6)],
    alpha: 0,
  }));

  let allArrived = false;

  function animate() {
    ctx.clearRect(0, 0, w, h);
    let arrivedCount = 0;
    petals.forEach(p => {
      p.x += (p.tx - p.x) * 0.04; p.y += (p.ty - p.y) * 0.04;
      p.alpha = Math.min(p.alpha + 0.02, 0.85); p.rotation += 0.02;
      if (Math.abs(p.x - p.tx) < 3 && Math.abs(p.y - p.ty) < 3) arrivedCount++;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    if (arrivedCount >= petals.length * 0.85 && !allArrived) {
      allArrived = true;
      setTimeout(() => {
        const waiting = document.getElementById("s2waiting");
        if (waiting) waiting.style.opacity = "0";
        const btn2 = document.getElementById("btn2");
        if (btn2) { btn2.classList.remove("hidden"); btn2.classList.add("visible"); }
      }, 600);
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

// =============================================
// GO TO SCREEN 3
// =============================================
function goTo3() { showScreen("screen3"); spawnFloatingPetals("floatingBg"); }

// =============================================
// PHOTO SCREEN — Cinematic
// =============================================
function goToPhotos() {
  showScreen("screenPhotos");
  currentPhotoIndex = 0;
  buildDots();
  loadPhoto(0);
  startSparkles();
  startPhotoAmbience();  // ← floating hearts + petals around photo
  startMusic();
  showMusicBarDark();
}

function buildDots() {
  const container = document.getElementById("photoDots");
  container.innerHTML = "";
  photos.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "photo-dot" + (i === 0 ? " active" : "");
    dot.onclick = () => { if (i !== currentPhotoIndex) { currentPhotoIndex = i; transitionToPhoto(i); } };
    container.appendChild(dot);
  });
}

function updateDots(index) {
  document.querySelectorAll(".photo-dot").forEach((d, i) => {
    d.classList.remove("active","done");
    if (i < index) d.classList.add("done");
    if (i === index) d.classList.add("active");
  });
}

function loadPhoto(index) {
  const bg = document.getElementById("photoBg");
  const counter = document.getElementById("photoCounter");
  const captionCard = document.getElementById("photoCaptionCard");
  const captionEyebrow = document.getElementById("captionEyebrow");
  const btnLabel = document.getElementById("nextBtnLabel");

  // Full bleed background — ::before (blurred fill) + ::after (sharp contain) inherit this
  bg.style.backgroundImage = `url('${photos[index]}')`;

  // Counter
  counter.textContent = `${String(index + 1).padStart(2,"0")} · ${String(photos.length).padStart(2,"0")}`;

  // Caption
  captionEyebrow.textContent = captions[index] || `memory ${index + 1}`;

  // Show caption after slight delay
  captionCard.classList.remove("visible");
  setTimeout(() => captionCard.classList.add("visible"), 600);

  // Button label
  btnLabel.textContent = index === photos.length - 1 ? "a message for you" : "next";

  updateDots(index);
}

function transitionToPhoto(index) {
  const bg = document.getElementById("photoBg");
  const captionCard = document.getElementById("photoCaptionCard");
  const screen = document.getElementById("screenPhotos");

  // White flash
  const flash = document.createElement("div");
  flash.className = "photo-flash";
  screen.appendChild(flash);
  setTimeout(() => flash.remove(), 500);

  // Fade bg out → swap → fade in
  captionCard.classList.remove("visible");
  bg.classList.add("transitioning");

  setTimeout(() => {
    loadPhoto(index);
    bg.classList.remove("transitioning");
    bg.style.opacity = "1";
  }, 420);
}

function nextPhoto() {
  if (currentPhotoIndex < photos.length - 1) {
    currentPhotoIndex++;
    transitionToPhoto(currentPhotoIndex);
  } else {
    stopSparkles();
    stopAmbience();
    goToFinal();
  }
}

// =============================================
// PHOTO SCREEN AMBIENCE — floating hearts + petals
// =============================================
let ambienceRafId = null;

function startPhotoAmbience() {
  const canvas = document.getElementById("ambienceCanvas");
  const ctx = canvas.getContext("2d");
  let w, h;

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  const particles = [];

  function makeHeart() {
    // spawn from bottom-left or bottom-right edges mostly
    const side = Math.random();
    return {
      type: "heart",
      x: side < 0.4 ? Math.random() * w * 0.25           // left zone
        : side < 0.8 ? w * 0.75 + Math.random() * w * 0.25 // right zone
        : Math.random() * w,                               // anywhere
      y: h + 20,
      size: 10 + Math.random() * 22,
      speedY: 0.7 + Math.random() * 1.1,
      speedX: (Math.random() - 0.5) * 0.6,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.018 + Math.random() * 0.022,
      wobbleAmp: 18 + Math.random() * 30,
      alpha: 0,
      maxAlpha: 0.35 + Math.random() * 0.35,
      color: ["#f48fb1","#f06292","#e91e63","#ff80ab","#fce4ec","#fff"][Math.floor(Math.random()*6)],
      life: 0,
      maxLife: 180 + Math.random() * 120,
    };
  }

  function makePetal() {
    return {
      type: "petal",
      x: Math.random() * w,
      y: -15,
      size: 5 + Math.random() * 9,
      speedY: 0.8 + Math.random() * 1.4,
      speedX: (Math.random() - 0.5) * 1.2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.04,
      alpha: 0,
      maxAlpha: 0.28 + Math.random() * 0.28,
      color: ["#f48fb1","#f8bbd0","#fce4ec","#ff80ab","#f06292"][Math.floor(Math.random()*5)],
      life: 0,
      maxLife: 200 + Math.random() * 100,
    };
  }

  function drawHeart(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.3);
    ctx.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.3);
    ctx.bezierCurveTo(x - size * 0.5, y + size * 0.65, x, y + size * 0.9, x, y + size);
    ctx.bezierCurveTo(x, y + size * 0.9, x + size * 0.5, y + size * 0.65, x + size * 0.5, y + size * 0.3);
    ctx.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.3);
    ctx.closePath();
    ctx.fill();

    // soft glow
    ctx.globalAlpha = alpha * 0.3;
    ctx.shadowColor = color;
    ctx.shadowBlur = size * 1.5;
    ctx.fill();
    ctx.restore();
  }

  function animateAmbience() {
    ctx.clearRect(0, 0, w, h);

    // spawn rate
    if (Math.random() < 0.055) particles.push(makeHeart());
    if (Math.random() < 0.08)  particles.push(makePetal());

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;

      // fade in / fade out
      const t = p.life / p.maxLife;
      const fadeAlpha = t < 0.15 ? (t / 0.15) * p.maxAlpha
                      : t > 0.78 ? ((1 - t) / 0.22) * p.maxAlpha
                      : p.maxAlpha;

      if (p.type === "heart") {
        p.wobble += p.wobbleSpeed;
        p.y -= p.speedY;
        p.x += Math.sin(p.wobble) * p.wobbleAmp * 0.012 + p.speedX;
        drawHeart(ctx, p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.color, fadeAlpha);
      } else {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotSpeed;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = fadeAlpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (p.life >= p.maxLife || p.y < -30 || p.y > h + 30) {
        particles.splice(i, 1);
      }
    }

    ambienceRafId = requestAnimationFrame(animateAmbience);
  }
  ambienceRafId = requestAnimationFrame(animateAmbience);
}

function stopAmbience() {
  if (ambienceRafId) { cancelAnimationFrame(ambienceRafId); ambienceRafId = null; }
}

// =============================================
// SPARKLES — twinkling stars over photo
// =============================================
function startSparkles() {
  const canvas = document.getElementById("sparkleCanvas");
  const ctx = canvas.getContext("2d");
  let w, h;
  const sparks = [];

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  function addSpark() {
    sparks.push({
      x: Math.random() * w, y: Math.random() * h,
      size: 1.5 + Math.random() * 3,
      life: 0, maxLife: 55 + Math.random() * 70,
      color: ["#fff","#fce4ec","#f8bbd0","#f48fb1","#fff9c4"][Math.floor(Math.random()*5)],
    });
  }

  function drawStar(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const r2 = r * 0.38;
    for (let j = 0; j < 8; j++) {
      const angle = (j * Math.PI) / 4 - Math.PI / 8;
      const rad = j % 2 === 0 ? r : r2;
      if (j === 0) ctx.moveTo(x + Math.cos(angle) * rad, y + Math.sin(angle) * rad);
      else ctx.lineTo(x + Math.cos(angle) * rad, y + Math.sin(angle) * rad);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function animateSparks() {
    ctx.clearRect(0, 0, w, h);
    if (Math.random() < 0.35) addSpark();
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life++;
      const t = s.life / s.maxLife;
      const alpha = t < 0.5 ? t * 2 * 0.75 : (1 - t) * 2 * 0.75;
      drawStar(ctx, s.x, s.y, s.size, s.color, alpha);
      if (s.life >= s.maxLife) sparks.splice(i, 1);
    }
    sparkleRafId = requestAnimationFrame(animateSparks);
  }
  sparkleRafId = requestAnimationFrame(animateSparks);
}

function stopSparkles() {
  if (sparkleRafId) { cancelAnimationFrame(sparkleRafId); sparkleRafId = null; }
}

// =============================================
// FINAL SCREEN
// =============================================
function goToFinal() {
  showScreen("screenFinal");
  spawnFloatingPetals("floatingBg3");
  launchConfetti();
  startFinalPetalHeart();
  showMusicBarLight();   // ← switch bar style for pink bg
}

function startFinalPetalHeart() {
  const canvas = document.getElementById("finalHeartCanvas");
  const ctx = canvas.getContext("2d");
  let w, h;

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  function heartPoint(t, scale) {
    const cx = w / 2, cy = h / 2 + 10;
    return {
      x: cx + scale * 16 * Math.pow(Math.sin(t), 3) / 16,
      y: cy - scale * (13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t)) / 16
    };
  }

  const heartScale = Math.min(w, h) * 0.36;
  const heartPositions = [];
  // Two rings of petals for a fuller heart
  for (let i = 0; i < 90; i++) heartPositions.push(heartPoint((i / 90) * Math.PI * 2, heartScale));
  for (let i = 0; i < 50; i++) heartPositions.push(heartPoint((i / 50) * Math.PI * 2, heartScale * 0.72));

  const petalColors = ["#f48fb1","#f06292","#e91e63","#fce4ec","#f8bbd0","#ff80ab","#fff","#ffcdd2"];

  const petals = heartPositions.map(target => ({
    x: Math.random() * w, y: Math.random() * h,
    tx: target.x, ty: target.y,
    size: 4 + Math.random() * 7,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.025,
    color: petalColors[Math.floor(Math.random() * petalColors.length)],
    alpha: 0,
    // slight breathing offset per petal for organic feel
    breathPhase: Math.random() * Math.PI * 2,
  }));

  let t = 0;
  let allArrived = false;

  function animate() {
    ctx.clearRect(0, 0, w, h);
    t += 0.016;
    let arrivedCount = 0;

    petals.forEach(p => {
      // ease toward target
      p.x += (p.tx - p.x) * 0.028;
      p.y += (p.ty - p.y) * 0.028;
      p.alpha = Math.min(p.alpha + 0.012, 0.72);
      p.rotation += p.rotSpeed;

      if (Math.abs(p.x - p.tx) < 4 && Math.abs(p.y - p.ty) < 4) arrivedCount++;

      // gentle breathing: petals pulse slightly in and out from heart center after arrival
      const breathScale = allArrived ? 1 + Math.sin(t * 1.2 + p.breathPhase) * 0.04 : 1;
      const drawX = allArrived ? w/2 + (p.tx - w/2) * breathScale : p.x;
      const drawY = allArrived ? h/2 + (p.ty - h/2) * breathScale : p.y;

      ctx.save();
      ctx.translate(drawX, drawY);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    if (arrivedCount >= petals.length * 0.9 && !allArrived) allArrived = true;

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

function launchConfetti() {
  const canvas = document.getElementById("finalCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const colors = ["#f48fb1","#e91e63","#f06292","#fce4ec","#f8bbd0","#ff80ab","#fff","#ce93d8"];
  const pieces = Array.from({length: 130}, () => ({
    x: Math.random() * canvas.width, y: -20 - Math.random() * 200,
    size: 5 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: 1.5 + Math.random() * 2.5, speedX: (Math.random() - 0.5) * 2,
    rotation: Math.random() * Math.PI * 2, rotSpeed: (Math.random() - 0.5) * 0.08,
    shape: Math.random() > 0.5 ? "circle" : "rect",
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speedY; p.x += p.speedX; p.rotation += p.rotSpeed;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
      ctx.globalAlpha = 0.82; ctx.fillStyle = p.color;
      if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0,0,p.size/2,0,Math.PI*2); ctx.fill(); }
      else ctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
      ctx.restore();
    });
    if (pieces.some(p => p.y < canvas.height + 30)) requestAnimationFrame(draw);
  }
  draw();
}

// =============================================
// FLOATING PETALS helper
// =============================================
function spawnFloatingPetals(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  const symbols = ["🌸","✿","❀","🌺","♥","✦","·"];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement("div");
    el.className = "fp";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + "%";
    el.style.fontSize = (10 + Math.random() * 16) + "px";
    el.style.animationDuration = (8 + Math.random() * 10) + "s";
    el.style.animationDelay = (Math.random() * 6) + "s";
    el.style.color = ["#f48fb1","#e91e63","#f06292","#c2185b","#f8bbd0"][Math.floor(Math.random()*5)];
    container.appendChild(el);
  }
}