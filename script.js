/* =========================================================
   KONFIGURASI UTAMA (MUDAH DIEDIT)
   ========================================================= */
const CONFIG = {
  calendarYear: 2026,
  calendarMonthIndex: 11, // 2 = March
  specialDay: 29,

  gachaponMessages: [
    "May turning 26 surround you with all the little things that make you feel truly loved.",
    "Thank you for always being such a good listener and bringing laughter to tiring days.",
    "Don't be afraid to try new things. You are much stronger and more capable than you often think.",
    "May every dream you quietly keep in your prayers come true one by one at the best time.",
    "Stay the warm, cheerful, and genuine Alexander you are. Happy birthday!"
  ],

  memories: [
    {
      src: "assets/image/1.JPG",
      caption: 'Always my <span class="script-word">favorite</span> person to look at.',
      rotate: "-3deg"
    },
    {
      src: "assets/image/2.PNG",
      caption: 'Every game feels ten times better playing with you.',
      rotate: "2.5deg"
    },
    {
      src: "assets/image/3.JPG",
      caption: 'A little bouquet of roses just for my<span class="script-word">favorite person</span>.',
      rotate: "-2deg"
    },
    {
      src: "assets/image/4.JPG",
      caption: 'Still can’t get over how adorable you look right here.',
      rotate: "3deg"
    },
    {
      src: "assets/image/5.PNG",
      caption: '<span class="script-word">Nine hours</span> on the phone and it still feels too short.',
      rotate: "-2.5deg"
    }
  ]
};

/* =========================================================
   SISTEM AUDIO: LAGU LOKAL (lagu.mp3) & SFX LEMBUT
   (Efek "dung dung" rendah sudah dihilangkan)
   ========================================================= */
let audioReady = false;
let isMuted = false;
let bgMusic = document.getElementById("bg-music");
let chimeSynth = null;
let tapSynth = null;

async function initAudio() {
  if (audioReady) return;
  try {
    // Mulai lagu.mp3 dari file lokal
    if (bgMusic) {
      bgMusic.volume = 0.35;
      bgMusic.muted = isMuted;
      bgMusic.play().catch(() => {});
    }

    if (typeof Tone !== "undefined") {
      await Tone.start();

      // Synth utama untuk efek suara chime lembut
      chimeSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: "sine" },
        envelope: { attack: 0.01, decay: 0.4, sustain: 0.04, release: 0.7 }
      }).toDestination();
      chimeSynth.volume.value = -14;

      // Pengganti MembraneSynth: tap halus bernada tinggi, tanpa suara "dung"
      tapSynth = new Tone.Synth({
        oscillator: { type: "triangle" },
        envelope: { attack: 0.005, decay: 0.05, sustain: 0, release: 0.04 }
      }).toDestination();
      tapSynth.volume.value = -24;
    }

    audioReady = true;
  } catch (err) {
    console.warn("Audio init skipped:", err);
  }
}

function playSoftClick() {
  if (!audioReady || isMuted || !tapSynth) return;
  tapSynth.triggerAttackRelease("A5", "32n");
}

function playPop() {
  if (!audioReady || isMuted || !tapSynth) return;
  tapSynth.triggerAttackRelease("C6", "32n");
}

// Efek chime tunggal lembut
function playChime() {
  if (!audioReady || isMuted || !chimeSynth) return;
  const now = Tone.now();
  chimeSynth.triggerAttackRelease("E6", "8n", now);
  chimeSynth.triggerAttackRelease("B6", "4n", now + 0.08);
}

// Efek sparkle chime bertingkat
function playSparkleChime() {
  if (!audioReady || isMuted || !chimeSynth) return;
  const now = Tone.now();
  chimeSynth.triggerAttackRelease("C6", "8n", now);
  chimeSynth.triggerAttackRelease("E6", "8n", now + 0.07);
  chimeSynth.triggerAttackRelease("G6", "8n", now + 0.14);
  chimeSynth.triggerAttackRelease("C7", "4n", now + 0.21);
}

document.getElementById("audio-toggle").addEventListener("click", async () => {
  if (!audioReady) await initAudio();
  isMuted = !isMuted;
  if (bgMusic) bgMusic.muted = isMuted;
  document.getElementById("icon-sound-on").classList.toggle("hidden", isMuted);
  document.getElementById("icon-sound-off").classList.toggle("hidden", !isMuted);
});

/* =========================================================
   NAVIGASI ANTARSCENE
   ========================================================= */
function goToScene(num) {
  document.querySelectorAll(".scene").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(`scene-${num}`);
  if (target) {
    target.classList.add("active");
    if (num === 2) onEnterCalendarScene();
    if (num === 6) playChime();
  }
}

/* =========================================================
   SCENE 01 — THE LITTLE GIFT
   ========================================================= */
const pullRibbon = document.getElementById("pull-ribbon");
const giftWrapper = document.getElementById("gift-wrapper");
const giftHint = document.getElementById("gift-hint");
let isDraggingRibbon = false;
let startY = 0;
let giftOpened = false;

function startRibbonDrag(clientY) {
  if (giftOpened) return;
  initAudio();
  isDraggingRibbon = true;
  startY = clientY;
  pullRibbon.style.animation = "none";
}

function moveRibbonDrag(clientY) {
  if (!isDraggingRibbon || giftOpened) return;
  const deltaY = Math.max(0, clientY - startY);
  const clamped = Math.min(deltaY, 95);
  pullRibbon.style.transform = `translate(-50%, ${clamped}px)`;

  if (deltaY >= 68) openGiftSequence();
}

function endRibbonDrag() {
  if (!isDraggingRibbon || giftOpened) return;
  isDraggingRibbon = false;
  pullRibbon.style.transform = "translateX(-50%)";
}

function openGiftSequence() {
  giftOpened = true;
  isDraggingRibbon = false;
  giftHint.style.opacity = "0";
  giftWrapper.classList.add("opening", "ribbon-gone");
  pullRibbon.style.transition = "transform 0.5s ease, opacity 0.5s ease";
  pullRibbon.style.transform = "translate(-50%, 120px)";
  pullRibbon.style.opacity = "0";

  playSoftClick();

  setTimeout(() => {
    giftWrapper.classList.add("lid-open");
    playSparkleChime();
    spawnSparkles(document.getElementById("gift-sparkles"), 10);
  }, 550);

  setTimeout(() => goToScene(2), 2300);
}

function spawnSparkles(container, count) {
  const symbols = ["✦", "✧", "⋆"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "sparkle-particle";
    el.textContent = symbols[i % symbols.length];
    const angle = (Math.PI * 2 * i) / count;
    const dist = 60 + Math.random() * 55;
    el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--ty", `${Math.sin(angle) * dist - 20}px`);
    el.style.left = "50%";
    el.style.top = "45%";
    container.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }
}

pullRibbon.addEventListener("mousedown", (e) => startRibbonDrag(e.clientY));
window.addEventListener("mousemove", (e) => moveRibbonDrag(e.clientY));
window.addEventListener("mouseup", endRibbonDrag);
pullRibbon.addEventListener("touchstart", (e) => startRibbonDrag(e.touches[0].clientY), { passive: true });
window.addEventListener("touchmove", (e) => moveRibbonDrag(e.touches[0].clientY), { passive: true });
window.addEventListener("touchend", endRibbonDrag);

/* =========================================================
   SCENE 02 — CALENDAR (MARCH 2027)
   ========================================================= */
function buildCalendar() {
  const grid = document.getElementById("calendar-grid");
  grid.innerHTML = "";
  const firstDay = new Date(CONFIG.calendarYear, CONFIG.calendarMonthIndex, 1).getDay();
  const daysInMonth = new Date(CONFIG.calendarYear, CONFIG.calendarMonthIndex + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    grid.appendChild(document.createElement("div"));
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    cell.className = "cal-day";
    cell.textContent = d;

    if (d === CONFIG.specialDay) {
      cell.classList.add("special-day");
      cell.id = "special-date-cell";
      cell.innerHTML = `
        <span>${d}</span>
        <svg class="hand-circle-svg" viewBox="0 0 50 50">
          <path class="hand-circle-path" d="M25,6 C37,5 45,15 44,26 C43,38 33,44 22,43 C10,42 5,32 7,20 C9,10 17,6 28,7" />
        </svg>
      `;
    }
    grid.appendChild(cell);
  }
}

function onEnterCalendarScene() {
  const specialCell = document.getElementById("special-date-cell");
  setTimeout(() => {
    specialCell.classList.add("draw-circle");
  }, 550);

  setTimeout(() => {
    specialCell.classList.add("circle-glow");
    playChime();
  }, 1650);

  setTimeout(() => {
    goToScene(3);
  }, 4200);
}

/* =========================================================
   SCENE 03 — GACHAPON COLLECTION
   ========================================================= */
let gachaIndex = 0;
let isDispensing = false;
const capsuleColors = ["#CD5782", "#DCD3AA", "#C7DAD8", "#F7D4E0", "#CD5782"];

function populateDomeCapsules() {
  const dome = document.getElementById("dome-capsules");
  const positions = [
    { l: 16, b: 10, c: "#CD5782" }, { l: 52, b: 8, c: "#DCD3AA" },
    { l: 88, b: 12, c: "#C7DAD8" }, { l: 124, b: 8, c: "#F7D4E0" },
    { l: 152, b: 14, c: "#CD5782" }, { l: 34, b: 42, c: "#C7DAD8" },
    { l: 74, b: 44, c: "#F7D4E0" }, { l: 112, b: 40, c: "#DCD3AA" },
    { l: 142, b: 46, c: "#C7DAD8" }, { l: 58, b: 74, c: "#CD5782" },
    { l: 96, b: 72, c: "#F7D4E0" }
  ];
  dome.innerHTML = "";
  positions.forEach((p) => {
    const cap = document.createElement("div");
    cap.className = "mini-cap";
    cap.style.left = `${p.l}px`;
    cap.style.bottom = `${p.b}px`;
    cap.style.background = `linear-gradient(to bottom, ${p.c} 50%, #FFFFFF 50%)`;
    dome.appendChild(cap);
  });
}

const gachaBtn = document.getElementById("gacha-btn");
const gachaMachine = document.getElementById("gacha-machine");
const dispensedCapsule = document.getElementById("dispensed-capsule");
const capsuleOverlay = document.getElementById("capsule-overlay");
const gachaHint = document.getElementById("gacha-hint");

gachaBtn.addEventListener("click", () => {
  initAudio();
  if (isDispensing || gachaIndex >= 5) return;
  isDispensing = true;
  playSoftClick();
  gachaHint.textContent = "...";
  gachaMachine.classList.add("shake");

  setTimeout(() => {
    gachaMachine.classList.remove("shake");
    const color = capsuleColors[gachaIndex % capsuleColors.length];
    dispensedCapsule.querySelector(".cap-half.top").style.background = color;
    dispensedCapsule.classList.remove("hidden");
    playPop();
    gachaHint.textContent = "Tap the capsule";
  }, 700);
});

dispensedCapsule.addEventListener("click", () => {
  dispensedCapsule.classList.add("hidden");
  const color = capsuleColors[gachaIndex % capsuleColors.length];
  document.getElementById("shell-left").style.background = color;
  document.getElementById("paper-tag").textContent = `Surprise #${gachaIndex + 1}`;
  document.getElementById("paper-text").textContent = CONFIG.gachaponMessages[gachaIndex];
  capsuleOverlay.classList.remove("hidden");
  playChime();
});

document.getElementById("paper-close-btn").addEventListener("click", () => {
  capsuleOverlay.classList.add("hidden");
  const dots = document.querySelectorAll("#gacha-dots .dot");
  if (dots[gachaIndex]) dots[gachaIndex].classList.add("opened");
  gachaIndex++;
  isDispensing = false;
  playSoftClick();

  if (gachaIndex >= 5) {
    gachaHint.textContent = "All surprises opened!";
    playSparkleChime();
    spawnSparkles(document.getElementById("gacha-sparkles"), 12);
    setTimeout(() => goToScene(4), 1500);
  } else {
    gachaHint.textContent = "Tap the knob";
  }
});

/* =========================================================
   SCENE 04 — POLAROID GALLERY & LIGHTBOX UTUH
   ========================================================= */
function buildGallery() {
  const track = document.getElementById("polaroid-track");
  track.innerHTML = "";
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  CONFIG.memories.forEach((item) => {
    const card = document.createElement("div");
    card.className = "polaroid-card";
    card.style.transform = `rotate(${item.rotate})`;
    card.innerHTML = `
      <div class="polaroid-photo-wrap">
        <img src="${item.src}" alt="Memory" loading="lazy">
      </div>
      <p class="polaroid-caption">${item.caption}</p>
    `;
    card.addEventListener("click", () => {
      playSoftClick();
      lightboxImg.src = item.src;
      lightboxCaption.innerHTML = item.caption;
      lightbox.classList.remove("hidden");
    });
    track.appendChild(card);
  });

  const closeLightbox = () => {
    playSoftClick();
    lightbox.classList.add("hidden");
  };
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.getElementById("to-wish-btn").addEventListener("click", () => {
    playChime();
    goToScene(5);
  });
}

/* =========================================================
   SCENE 05 — MAKE A WISH (CAKE)
   ========================================================= */
const blowBtn = document.getElementById("blow-btn");
const cakeWrapper = document.getElementById("cake-wrapper");
const letterPopup = document.getElementById("letter-popup");

blowBtn.addEventListener("click", () => {
  initAudio();
  blowBtn.disabled = true;
  blowBtn.style.opacity = "0.5";
  cakeWrapper.classList.add("candles-blown");

  spawnConfetti();
  setTimeout(() => {
    letterPopup.classList.remove("hidden");
    playSparkleChime();
  }, 1150);
});

function spawnConfetti() {
  const container = document.getElementById("confetti-container");
  const colors = ["#CD5782", "#DCD3AA", "#C7DAD8", "#FFFFFF"];
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.background = colors[i % colors.length];
    piece.style.left = "50%";
    piece.style.top = "20%";
    piece.style.setProperty("--cx", `${(Math.random() - 0.5) * 240}px`);
    piece.style.setProperty("--cy", `${80 + Math.random() * 140}px`);
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 1700);
  }
}

document.getElementById("open-letter-btn").addEventListener("click", () => {
  playChime();
  letterPopup.classList.add("hidden");
  goToScene(6);
});

/* =========================================================
   INISIALISASI
   ========================================================= */
window.addEventListener("DOMContentLoaded", () => {
  buildCalendar();
  populateDomeCapsules();
  buildGallery();
});