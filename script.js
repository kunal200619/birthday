// ===== PHOTO DATA =====
const photos = [
  {
    emoji: "🎂",
    bg: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    label: "Happy Birthday!"
  },
  {
    emoji: "🥳",
    bg: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    label: "Wishing You Joy!"
  },
  {
    emoji: "🎁",
    bg: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
    label: "Many Surprises!"
  },
  {
    emoji: "🌟",
    bg: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    label: "Shine Bright!"
  },
  {
    emoji: "🎉",
    bg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    label: "Celebrate Big!"
  }
];

// ===== STATE =====
let current = 0;
let animating = false;
let opened = false;
let dragStartX = null;

// ===== ELEMENTS =====
const card        = document.getElementById("card");
const cardClosed  = document.getElementById("cardClosed");
const cardOpen    = document.getElementById("cardOpen");
const slide       = document.getElementById("slide");
const photoCircle = document.getElementById("photoCircle");
const slideLabel  = document.getElementById("slideLabel");
const dotsEl      = document.getElementById("dots");
const arrowLeft   = document.getElementById("arrowLeft");
const arrowRight  = document.getElementById("arrowRight");
const swipeHint   = document.getElementById("swipeHint");
const particlesEl = document.getElementById("particles");
const starsEl     = document.getElementById("stars");

// ===== CREATE STARS =====
for (let i = 0; i < 30; i++) {
  const star = document.createElement("div");

  const size = 1 + Math.random() * 3;

  star.style.cssText = `
    width:${size}px;
    height:${size}px;
    left:${Math.random() * 100}%;
    top:${Math.random() * 100}%;
    opacity:${0.3 + Math.random() * 0.5};
    --dur:${2 + Math.random() * 3}s;
    --delay:${Math.random() * 3}s;
  `;

  starsEl.appendChild(star);
}

// ===== BUILD DOTS =====
function buildDots() {
  dotsEl.innerHTML = "";

  photos.forEach((_, i) => {
    const dot = document.createElement("div");

    dot.className = "dot" + (i === current ? " active" : "");

    dot.addEventListener("click", (e) => {
      e.stopPropagation();

      if (i > current) {
        goNext();
      } else if (i < current) {
        goPrev();
      }
    });

    dotsEl.appendChild(dot);
  });
}

// ===== UPDATE SLIDE =====
function updateSlide() {
  const p = photos[current];

  slide.style.background = p.bg;
  photoCircle.textContent = p.emoji;
  slideLabel.textContent = p.label;

  arrowLeft.classList.toggle("hidden", current === 0);

  arrowRight.classList.toggle(
    "hidden",
    current === photos.length - 1
  );

  buildDots();
}

// ===== NEXT SLIDE =====
function goNext() {
  if (animating || current >= photos.length - 1) return;

  animating = true;

  slide.classList.add("slide-out-left");

  setTimeout(() => {
    current++;

    slide.classList.remove("slide-out-left");

    updateSlide();

    // Restart animation
    slide.style.animation = "none";
    slide.offsetHeight;
    slide.style.animation = "";

    animating = false;
  }, 420);
}

// ===== PREVIOUS SLIDE =====
function goPrev() {
  if (animating || current <= 0) return;

  animating = true;

  slide.classList.add("slide-out-right");

  setTimeout(() => {
    current--;

    slide.classList.remove("slide-out-right");

    updateSlide();

    // Restart animation
    slide.style.animation = "none";
    slide.offsetHeight;
    slide.style.animation = "";

    animating = false;
  }, 420);
}

// ===== PARTICLE EFFECT =====
function spawnParticles() {
  const colors = [
    "#ffd700",
    "#ff6b6b",
    "#a78bfa",
    "#34d399",
    "#fb923c",
    "#f472b6",
    "#60a5fa"
  ];

  for (let i = 0; i < 28; i++) {
    const p = document.createElement("div");

    const size = 6 + Math.random() * 10;

    p.style.cssText = `
      left:${30 + Math.random() * 40}%;
      top:${20 + Math.random() * 40}%;
      width:${size}px;
      height:${size}px;
      background:${
        colors[Math.floor(Math.random() * colors.length)]
      };
      --tx:${(Math.random() - 0.5) * 240}px;
      --ty:${-(60 + Math.random() * 180)}px;
      --delay:${Math.random() * 0.3}s;
    `;

    particlesEl.appendChild(p);
  }

  setTimeout(() => {
    particlesEl.innerHTML = "";
  }, 1500);
}

// ===== OPEN CARD =====
function openCard() {
  if (opened) return;

  opened = true;

  // Burst animation
  card.classList.add("burst");

  spawnParticles();

  setTimeout(() => {
    card.classList.remove("burst");
  }, 700);

  // Show open card
  cardClosed.style.display = "none";
  cardOpen.style.display = "block";

  card.classList.add("opened");

  swipeHint.style.display = "block";

  updateSlide();
}

// ===== TOUCH SWIPE =====
card.addEventListener("touchstart", (e) => {
  if (!opened) return;

  dragStartX = e.touches[0].clientX;
});

card.addEventListener("touchend", (e) => {
  if (!opened || dragStartX === null) return;

  const dx = e.changedTouches[0].clientX - dragStartX;

  if (Math.abs(dx) > 40) {
    dx < 0 ? goNext() : goPrev();
  }

  dragStartX = null;
});

// ===== MOUSE DRAG =====
card.addEventListener("mousedown", (e) => {
  if (!opened) return;

  dragStartX = e.clientX;
});

card.addEventListener("mouseup", (e) => {
  if (!opened || dragStartX === null) return;

  const dx = e.clientX - dragStartX;

  if (Math.abs(dx) > 40) {
    dx < 0 ? goNext() : goPrev();
  }

  dragStartX = null;
});

// ===== TAP TO OPEN =====
card.addEventListener("click", () => {
  if (!opened) {
    openCard();
  }
});

// ===== ARROWS =====
arrowLeft.addEventListener("click", (e) => {
  e.stopPropagation();
  goPrev();
});

arrowRight.addEventListener("click", (e) => {
  e.stopPropagation();
  goNext();
});