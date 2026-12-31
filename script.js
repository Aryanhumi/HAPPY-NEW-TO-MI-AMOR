/* ==========================================================================
   NEW YEAR 2027 GIFT WEBSITE — JAVASCRIPT
   Edit the arrays below (GALLERY_ITEMS, MEMORIES, WISHES) to personalize!
   ========================================================================== */

// --- 1. EDIT YOUR PHOTOS & CAPTIONS HERE ---
const GALLERY_ITEMS = [
  {
    src: "images/cutie.jpeg",
    title: "my cutie bacha",
    date: "november 2026",
    caption: " so beautiful so elegent just looking like awowww."
  },
  {
    src: "images/body.jpeg",
    title: "your fav thing hopefully",
    caption: "by body ur body ur bodu my body yum yummm."
  },
  {
    src: "images/salute.jpeg",
    title: "Random Dates after collage",
    date: "April 2026",
    caption: "captain bhandhushree reporting maam."
  },
  {
    src: "images/sleep.jpeg",
    title: "good girl",
    date: "August 2026",
    caption: "mn krta h apka glt faida utha u ,itni cute and sexy ho ho"
  },
  {
    type: "video",
    src: "images/bus.mp4",
    title: "bumpy ride on bus",
    date: "August 2026",
    caption: "cute moment u using my shoulder for sleep."
  },
  {
    type: "video",
    src: "images/ride.mp4",
    title: "apka personal driver",
    date: "november 2026",
    caption: "malik wo that galti ho gai, gadi ka tel khatm ho gya malik."
  },
  {
    type: "video",
    src: "images/naughty.mp4",
    title: "my tharkulli",
    date: "november 2026",
    caption: "i like these moment when u want me ,u touch me like ya ur mine show authority on me and in my everything"
  },
  {
    type: "video",
    src: "images/body.mp4",
    title: "your gift 👄",
    caption: "full video ka maza le madam and neeche ka nalka band kr lena."
  },
  {
    type: "video",
    src: "images/firstd.mp4",
    title: "cute date",
    caption: "we look cute together omwww."
  },
  {
    src: "images/yummy.jpeg",
    title: "love u",
    date: "August 2026",
    caption: "you are my yummy feast, which im missing very much"
  },
];

// --- 2. EDIT YOUR TIMELINE MEMORIES HERE ---
const MEMORIES = [
  {
    category: "cozy",
    date: "december 2026",
    location: "Our Favorite Moment",
    title: "24/7 Cuddle",
    description: "best part of our day was when we hugged eachother like ya no tension sari problem jhat se gayab and that love and wormth cant be explained into words."
  },
  {
    category: "thrill",
    date: "kabhi bhi",
    location: "kahi bhi",
    title: "movie dates",
    description: "movie with u is total cheaos and best part that we both cant resist like hall is empty and we can do whatever we want,that thrill to touch u is unmatched,and the way u controlled your orgasm and i use to push it to make it difficult for u muhawmaaa."
  },
  {
    category: "fun,seductive and horror",
    date: "december 2026",
    location: "sath mai",
    title: "sucking and biting",
    description: "when u will initiate and come on top is so seductive that i cant tell u like ya ur queen do it im urs, and when u us eto bite me it was horror sometimes for me as it use to pain but it was fun also because its pure love "
  },
  {
    category: "18 plus",
    date: "December 2026",
    location: "hum tum ek kamre mai band ho",
    title: "romance and love",
    description: "i always want to be by ur side even when im irritated my ur kisses ,i miss those days and night of random love making ,making u feel the stars and all that emotions that i could with my hands and bunty and obviouslu😛 this,we did everything that we were not supposed to do ,partners in crime "
  }
];

// --- 3. EDIT YOUR 2027 WISHES HERE ---
const WISHES = [
  "May 2027 bring you mornings that feel soft, love that keep us connected , and peace that stays.",
  "Wishing you brave new adventures, unforgettable memories, and every single dream you have may come true.",
  "May you always remember how deeply i love u, and appreciate how you are and how u make me also feel special and you are very brave to handle things especially on the tough days.",
  "god brings u so much joy love and happines , and ya that late-night talks, and memories we'll laugh about for decades.",
  "May this year surprise you with good news, gentle people, and moments that make you pause and smile. and dont forget me ",
  "Wishing you endless good health, radiant confidence, and the exact kind of happiness you give everyone else.",
  "this thing is nothing infront of joy u give to me happy new yr my love i love u so so so much and may i be ur life partner i hope ",
  "lot of pucchi from my side happy new yr idk ab kab milege but jab bhi hoga palang tod pyar hoga "
];

// Global State
let currentLightboxIndex = 0;
let lastWishIndex = -1;
let audioCtx = null;
let chimeTimer = null;
let isMusicPlaying = false;

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  initStarfield();
  renderMemories("all");
  renderGallery();
  initScrollReveal();
  initNavigation();
  initEnvelope();
  initFlipCards();
  initWishJar();
  initConfettiButtons();
  initLightbox();
  initMusicToggle();
});

// --- TOAST HELPER ---
function showToast(message) {
  const toast = document.getElementById("toast");
  const text = document.getElementById("toast-text");
  if (!toast || !text) return;
  text.textContent = message;
  toast.classList.remove("opacity-0", "translate-y-4", "pointer-events-none");
  toast.classList.add("opacity-100", "translate-y-0");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-4", "pointer-events-none");
    toast.classList.remove("opacity-100", "translate-y-0");
  }, 2800);
}

// --- CONFETTI & FIREWORKS ---
function launchCelebrationBurst() {
  if (typeof window.confetti === "function") {
    const colors = ["#d4af37", "#f3d98b", "#fff2c6", "#e6b8a2", "#ffffff"];
    window.confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.65 },
      colors
    });
    setTimeout(() => {
      window.confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors
      });
      window.confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors
      });
    }, 220);
  }
  showToast("Cheers to a magical 2027!");
}

function initConfettiButtons() {
  document.querySelectorAll("[data-celebrate]").forEach((btn) => {
    btn.addEventListener("click", launchCelebrationBurst);
  });
}

// --- AMBIENT STARFIELD CANVAS ---
function initStarfield() {
  const canvas = document.getElementById("starfield-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let stars = [];
  let animId = null;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(70, Math.floor((width * height) / 22000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.65 + 0.2,
      speed: Math.random() * 0.008 + 0.003,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.35
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.gold
        ? `rgba(243, 217, 139, ${s.alpha * twinkle})`
        : `rgba(255, 255, 255, ${s.alpha * twinkle})`;
      ctx.fill();
    }
    animId = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  if (animId) cancelAnimationFrame(animId);
  animId = requestAnimationFrame(draw);
}

// --- MEMORIES TIMELINE & FILTERS ---
function renderMemories(filter) {
  const container = document.getElementById("timeline-list");
  if (!container) return;

  const items = filter === "all"
    ? MEMORIES
    : MEMORIES.filter((m) => m.category === filter);

  container.innerHTML = items.map((m, idx) => {
    const isLeft = idx % 2 === 0;
    const badgeLabels = {
      cozy: "Cozy Day",
      adventures: "Adventure",
      laughs: "Pure Laughs"
    };
    return `
      <div class="relative flex flex-col md:flex-row items-start md:items-center ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}">
        <!-- Center Gold Dot -->
        <div class="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#d4af37] ring-4 ring-[#0b1120] z-10 shadow-[0_0_16px_rgba(212,175,55,0.7)]"></div>

        <!-- Card -->
        <div class="w-full md:w-[46%] glass-card rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="text-xs font-medium tracking-wider uppercase text-[#f3d98b]">${m.date}</span>
            <span class="text-xs px-2.5 py-0.5 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#faf7f2]/85">${badgeLabels[m.category] || m.category}</span>
          </div>
          <h3 class="font-serif-display text-xl text-[#faf7f2] mb-1.5">${m.title}</h3>
          <p class="text-xs text-[#e6b8a2] mb-3 flex items-center gap-1.5">
            <i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${m.location}
          </p>
          <p class="text-sm text-[#cbd5e1] leading-relaxed">${m.description}</p>
        </div>
      </div>
    `;
  }).join("");

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function initNavigation() {
  // Timeline filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMemories(btn.dataset.filter || "all");
    });
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }
}

// --- GALLERY RENDERING (Photos + Videos) ---
function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  grid.innerHTML = GALLERY_ITEMS.map((item, idx) => {
    const isVideo = item.type === "video";
    const mediaHTML = isVideo
      ? `<video src="${item.src}#t=0.1" muted playsinline preload="metadata" class="w-full h-full object-cover"></video>
         <div class="absolute inset-0 flex items-center justify-center bg-black/25 pointer-events-none">
           <div class="w-12 h-12 rounded-full bg-[#0b1120]/75 border border-[#f3d98b]/60 text-[#f3d98b] flex items-center justify-center">
             <i data-lucide="play" class="w-5 h-5 fill-current ml-0.5"></i>
           </div>
         </div>`
      : `<img src="${item.src}" alt="${item.title}" class="w-full h-full object-cover" loading="lazy" />`;

    return `
      <button type="button" data-gallery-index="${idx}" class="gallery-card text-left glass-card rounded-2xl overflow-hidden group focus:outline-none focus:ring-2 focus:ring-[#d4af37]">
        <div class="relative aspect-[4/3] overflow-hidden bg-[#111827]">
          ${mediaHTML}
          <div class="absolute inset-0 bg-gradient-to-t from-[#0b1120]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <span class="text-xs font-medium text-[#f3d98b] flex items-center gap-1.5">
              <i data-lucide="${isVideo ? "play-circle" : "maximize-2"}" class="w-3.5 h-3.5"></i>
              ${isVideo ? "Tap to play video" : "Tap to view memory"}
            </span>
          </div>
        </div>
        <div class="p-5">
          <p class="text-[11px] uppercase tracking-widest text-[#d4af37] mb-1">${item.date}</p>
          <h3 class="font-serif-display text-lg text-[#faf7f2] mb-1.5">${item.title}</h3>
          <p class="text-sm text-[#94a3b8] line-clamp-2 leading-relaxed">${item.caption}</p>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll("[data-gallery-index]").forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.dataset.galleryIndex));
    });
  });

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

// --- LIGHTBOX MODAL (Photos + Videos) ---
function openLightbox(index) {
  currentLightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  const item = GALLERY_ITEMS[currentLightboxIndex];
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const video = document.getElementById("lightbox-video");
  const title = document.getElementById("lightbox-title");
  const date = document.getElementById("lightbox-date");
  const caption = document.getElementById("lightbox-caption");

  if (!modal || !img || !video) return;

  if (item.type === "video") {
    img.classList.add("hidden");
    video.classList.remove("hidden");
    video.src = item.src;
    video.play().catch(() => {});
  } else {
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.classList.add("hidden");
    img.classList.remove("hidden");
    img.src = item.src;
    img.alt = item.title;
  }

  title.textContent = item.title;
  date.textContent = item.date;
  caption.textContent = item.caption;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const video = document.getElementById("lightbox-video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function initLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => openLightbox(currentLightboxIndex + 1));

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!modal || modal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentLightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentLightboxIndex + 1);
  });
}

// --- SEALED ENVELOPE LETTER ---
function initEnvelope() {
  const sealedView = document.getElementById("envelope-sealed");
  const openView = document.getElementById("letter-opened");
  const openBtn = document.getElementById("open-envelope-btn");
  const closeBtn = document.getElementById("close-letter-btn");

  if (openBtn && sealedView && openView) {
    openBtn.addEventListener("click", () => {
      sealedView.classList.add("hidden");
      openView.classList.remove("hidden");
      if (typeof window.confetti === "function") {
        window.confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.6 },
          colors: ["#d4af37", "#f3d98b", "#e6b8a2"]
        });
      }
    });
  }

  if (closeBtn && sealedView && openView) {
    closeBtn.addEventListener("click", () => {
      openView.classList.add("hidden");
      sealedView.classList.remove("hidden");
    });
  }
}

// --- FLIP CARDS ---
function initFlipCards() {
  document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });
}

// --- 2027 WISH JAR ---
function initWishJar() {
  const btn = document.getElementById("draw-wish-btn");
  const output = document.getElementById("wish-output");
  if (!btn || !output) return;

  btn.addEventListener("click", () => {
    let idx = Math.floor(Math.random() * WISHES.length);
    if (WISHES.length > 1 && idx === lastWishIndex) {
      idx = (idx + 1) % WISHES.length;
    }
    lastWishIndex = idx;
    output.style.opacity = "0";
    setTimeout(() => {
      output.textContent = `"${WISHES[idx]}"`;
      output.style.opacity = "1";
    }, 180);
    if (typeof window.confetti === "function") {
      window.confetti({
        particleCount: 28,
        spread: 50,
        origin: { y: 0.72 },
        colors: ["#f3d98b", "#d4af37", "#fff2c6"]
      });
    }
  });
}

// --- SCROLL REVEAL ---
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  els.forEach((el) => obs.observe(el));
}

// --- SOFT MUSIC-BOX CHIME (Web Audio API — zero external MP3 needed!) ---
function playSoftChimeChord() {
  if (!audioCtx || audioCtx.state !== "running") return;
  const chords = [
    [261.63, 329.63, 392.00, 493.88], // Cmaj7
    [220.00, 261.63, 329.63, 392.00], // Am7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 392.00]  // G6
  ];
  const now = audioCtx.currentTime;
  const chord = chords[Math.floor((now / 3.6) % chords.length)];

  chord.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now + i * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.025, now + i * 0.25 + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.25 + 2.8);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + i * 0.25);
    osc.stop(now + i * 0.25 + 3.0);
  });
}

function initMusicToggle() {
  const btn = document.getElementById("music-toggle");
  const label = document.getElementById("music-label");
  const audio = document.getElementById("bg-music");
  if (!btn || !audio) return;

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.volume = 0.6;
      audio.play().catch(() => {
        showToast("Tap again to start the music.");
      });
      isMusicPlaying = true;
      if (label) label.textContent = "Pause Chimes";
      btn.classList.add("border-[#f3d98b]", "text-[#f3d98b]");
      showToast("Playing your music box chime");
    } else {
      audio.pause();
      isMusicPlaying = false;
      if (label) label.textContent = "Play Chimes";
      btn.classList.remove("border-[#f3d98b]", "text-[#f3d98b]");
    }
  });
}
