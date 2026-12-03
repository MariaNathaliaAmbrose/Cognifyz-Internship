/* =========================================================
   gallery.js – Progressive enhancements for Level 3 Task 1
   The slideshow auto-transitions via pure HTML/CSS @keyframes
   and thumbnails enlarge via pure CSS :target overlays.
   This script adds:
   1. Interactive Prev/Next/Dot & Pause controls on slideshow
   2. Category filtering (All, Sky & Light, Landscapes, Nature)
   3. CSS visual filter switcher (Original, Warm, Cool, B&W)
   4. Keyboard Esc & Arrow navigation for enlarged :target views
   ========================================================= */

// ----- 1. Slideshow Interactive Controls -----
const slideshow = document.getElementById("slideshow");
const slides = document.querySelectorAll(".css-slide");
const dots = document.querySelectorAll("#dots .dot");
const prevBtn = document.getElementById("slide-prev");
const nextBtn = document.getElementById("slide-next");
const pauseBtn = document.getElementById("pause-btn");

let currentIndex = 0;
let isManual = false;
let isPaused = false;

function setManualSlide(idx) {
  if (!slideshow || !slides.length) return;
  isManual = true;
  slideshow.classList.add("manual-mode");
  currentIndex = (idx + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === currentIndex));
  dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
  if (pauseBtn) pauseBtn.textContent = "Resume Auto";
}

if (prevBtn) prevBtn.addEventListener("click", () => setManualSlide(currentIndex - 1));
if (nextBtn) nextBtn.addEventListener("click", () => setManualSlide(currentIndex + 1));

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => setManualSlide(i));
});

if (pauseBtn && slideshow) {
  pauseBtn.addEventListener("click", () => {
    if (isManual) {
      isManual = false;
      isPaused = false;
      slideshow.classList.remove("manual-mode", "is-paused");
      pauseBtn.textContent = "Pause Auto";
      return;
    }
    isPaused = !isPaused;
    slideshow.classList.toggle("is-paused", isPaused);
    pauseBtn.textContent = isPaused ? "Resume Auto" : "Pause Auto";
  });
}

// ----- 2. Gallery Category Filter -----
const filterBtns = document.querySelectorAll("#category-filters .filter-pill");
const thumbCards = document.querySelectorAll("#gallery-grid .thumb-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter") || "all";
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    thumbCards.forEach((card) => {
      const cats = (card.getAttribute("data-category") || "").split(" ");
      const visible = filter === "all" || cats.includes(filter);
      card.classList.toggle("hidden", !visible);
    });
  });
});

// ----- 3. CSS Image Filter Effects -----
const fxBtns = document.querySelectorAll("#fx-controls .filter-pill");
const galleryGrid = document.getElementById("gallery-grid");

fxBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const fx = btn.getAttribute("data-fx") || "";
    fxBtns.forEach((b) => b.classList.toggle("active", b === btn));
    if (galleryGrid) {
      galleryGrid.classList.remove("fx-warm", "fx-cool", "fx-bw");
      if (fx) galleryGrid.classList.add(fx);
    }
  });
});

// ----- 4. Keyboard Navigation for :target Enlarged Lightboxes -----
const lightboxIds = [
  "#enlarge-sunrise",
  "#enlarge-ocean",
  "#enlarge-forest",
  "#enlarge-desert",
  "#enlarge-star",
  "#enlarge-sakura",
];

document.addEventListener("keydown", (e) => {
  const activeIdx = lightboxIds.indexOf(window.location.hash);
  if (activeIdx === -1) return;

  if (e.key === "Escape") {
    window.location.hash = "#gallery-section";
  } else if (e.key === "ArrowRight") {
    window.location.hash = lightboxIds[(activeIdx + 1) % lightboxIds.length];
  } else if (e.key === "ArrowLeft") {
    window.location.hash = lightboxIds[(activeIdx - 1 + lightboxIds.length) % lightboxIds.length];
  }
});
