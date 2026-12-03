/* =========================================================
   main.js – Shared Archival Portal Utilities
   1. Dark / Light ("Evening Study" / "Parchment") theme toggle
   2. Mobile sidebar drawer & pure-CSS top nav sync
   3. Live global search bar across all levels, tasks & plates
   4. Scroll progress bar & Back-to-top button
   5. Toast notifications & copy email
   6. Sidebar progress ledger sync
   ========================================================= */

// ----- 1. Theme Persistence -----
const root = document.documentElement;
const savedTheme = localStorage.getItem("cz-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
}

function updateThemeIcon(btn) {
  if (!btn) return;
  const isDark = root.getAttribute("data-theme") === "dark";
  btn.textContent = isDark ? "☀" : "☾";
  btn.setAttribute("aria-label", isDark ? "Switch to parchment light mode" : "Switch to evening dark mode");
}

const themeBtn = document.getElementById("theme-toggle");
updateThemeIcon(themeBtn);
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("cz-theme", next);
    updateThemeIcon(themeBtn);
  });
}

// ----- 2. Sidebar Drawer (Mobile/Tablet) & Top Nav Sync -----
const sidebar = document.getElementById("archival-sidebar");
const sidebarOpenBtn = document.getElementById("sidebar-open-btn");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");

function setSidebarOpen(open) {
  if (!sidebar) return;
  sidebar.classList.toggle("open", open);
  if (sidebarBackdrop) sidebarBackdrop.classList.toggle("open", open);
  if (sidebarOpenBtn) sidebarOpenBtn.setAttribute("aria-expanded", String(open));
}

if (sidebarOpenBtn) {
  sidebarOpenBtn.addEventListener("click", () => {
    setSidebarOpen(!sidebar?.classList.contains("open"));
  });
}
if (sidebarBackdrop) {
  sidebarBackdrop.addEventListener("click", () => setSidebarOpen(false));
}

const navCheck = document.getElementById("nav-check");
const navLabel = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navCheck && navLabel) {
  navCheck.addEventListener("change", () => {
    navLabel.setAttribute("aria-expanded", String(navCheck.checked));
  });
  if (mainNav) {
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navCheck.checked = false;
        navLabel.setAttribute("aria-expanded", "false");
      });
    });
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setSidebarOpen(false);
    if (navCheck && navCheck.checked) {
      navCheck.checked = false;
      navLabel?.setAttribute("aria-expanded", "false");
    }
  }
});

// ----- 3. Global Live Search Bar -----
const SEARCH_INDEX = [
  { title: "Internship Landing Page", meta: "Level 3 Task 2 • Home", url: "index.html", tags: "home landing cognifyz web developer internship overview duration" },
  { title: "Apply Now & Application Form", meta: "Level 3 Task 2 • Home", url: "index.html#apply", tags: "apply application form modal email contact" },
  { title: "Internship Highlights & Benefits", meta: "Level 3 Task 2 • Home", url: "index.html#benefits", tags: "benefits mentorship experience certificate remote portfolio" },
  { title: "Qualifications & Tech Stack", meta: "Level 3 Task 2 • Home", url: "index.html#qualifications", tags: "skills html css javascript bootstrap uikit git" },
  { title: "HTML/CSS Page, Form & 3-Link Nav", meta: "Level 1 Task 1 • Basics", url: "level1.html#task1", tags: "level 1 heading paragraph image single input form navigation 3 links" },
  { title: "Color-Changing Button", meta: "Level 1 Task 2 • JavaScript", url: "level1.html#task2", tags: "javascript button color hex swatch click" },
  { title: "Time-Based Greeting Alert", meta: "Level 1 Task 2 • JavaScript", url: "level1.html#task2", tags: "alert greeting time clock morning afternoon evening" },
  { title: "Two-Number Addition Calculator", meta: "Level 1 Task 2 • JavaScript", url: "level1.html#task2", tags: "calculator add sum numbers javascript math" },
  { title: "UIkit Responsive Cards", meta: "Level 2 Task 1 • Frameworks", url: "level2.html#uikit-cards", tags: "uikit card image text responsive framework level 2" },
  { title: "Bootstrap 5 Responsive Grid", meta: "Level 2 Task 1 • Frameworks", url: "level2.html#bootstrap-grid", tags: "bootstrap grid layout columns row responsive framework" },
  { title: "Media Queries & Hamburger Menu", meta: "Level 2 Task 2 • Responsive", url: "level2.html#responsive-design", tags: "media queries mobile hamburger menu html css viewport" },
  { title: "Automatic HTML & CSS Slideshow", meta: "Level 3 Task 1 • Gallery", url: "gallery.html#slideshow-section", tags: "slideshow carousel keyframes automatic html css" },
  { title: "Click-to-Enlarge CSS Gallery", meta: "Level 3 Task 1 • Gallery", url: "gallery.html#gallery-section", tags: "gallery thumbnail enlarge target lightbox filter" },
  { title: "Plate 01: Sunrise Peaks (sunrise.png)", meta: "Gallery Specimen", url: "gallery.html#enlarge-sunrise", tags: "sunrise mountains morning sky photo" },
  { title: "Plate 02: Ocean Dusk (ocean.png)", meta: "Gallery Specimen", url: "gallery.html#enlarge-ocean", tags: "ocean sea waves dusk water photo" },
  { title: "Plate 03: Green Forest (forest.png)", meta: "Gallery Specimen", url: "gallery.html#enlarge-forest", tags: "forest trees green nature woods photo" },
  { title: "Plate 04: Desert Dunes (desert.png)", meta: "Gallery Specimen", url: "gallery.html#enlarge-desert", tags: "desert sand dunes landscape photo" },
  { title: "Plate 05: Starry Night (star.png)", meta: "Gallery Specimen", url: "gallery.html#enlarge-star", tags: "stars night sky cosmos astronomy photo" },
  { title: "Plate 06: Sakura Blossoms (sakura.png)", meta: "Gallery Specimen", url: "gallery.html#enlarge-sakura", tags: "sakura cherry blossom spring flowers photo" },
];

const searchInput = document.getElementById("portal-search");
const searchResults = document.getElementById("search-results");

function renderSearch(query) {
  if (!searchResults) return;
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.classList.remove("open");
    searchResults.innerHTML = "";
    return;
  }
  const matches = SEARCH_INDEX.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.meta.toLowerCase().includes(q) ||
      item.tags.toLowerCase().includes(q)
  ).slice(0, 7);

  if (!matches.length) {
    searchResults.innerHTML = `<div class="search-empty">No archival entry matches "${query}".</div>`;
  } else {
    searchResults.innerHTML = matches
      .map(
        (m) =>
          `<a class="search-result-item" href="${m.url}"><strong>${m.title}</strong><small>${m.meta}</small></a>`
      )
      .join("");
  }
  searchResults.classList.add("open");
}

if (searchInput && searchResults) {
  searchInput.addEventListener("input", (e) => renderSearch(e.target.value));
  searchInput.addEventListener("focus", (e) => {
    if (e.target.value.trim()) renderSearch(e.target.value);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      searchResults.classList.remove("open");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      document.activeElement?.tagName !== "INPUT" &&
      document.activeElement?.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      searchInput.focus();
    }
  });
}

// ----- 4. Scroll Progress & Back-to-Top -----
const scrollProgress = document.getElementById("scroll-progress");
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && docHeight > 0) {
    scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
  }
  if (backToTop) {
    backToTop.classList.toggle("visible", scrollTop > 320);
  }
}, { passive: true });

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ----- 5. Toast Notifications, Email Copy & Footer Year -----
window.showToast = function showToast(message) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.25s ease";
    setTimeout(() => toast.remove(), 250);
  }, 3000);
};

document.querySelectorAll("[data-copy-email]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.getAttribute("data-copy-email") || "info@cognifyz.com";
    try {
      await navigator.clipboard.writeText(email);
      window.showToast(`Copied ${email}`);
    } catch {
      window.showToast(`Email: ${email}`);
    }
  });
});

const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// ----- 6. Sidebar Progress Ledger Sync -----
window.updateHeaderProgress = function updateHeaderProgress() {
  const textEl = document.getElementById("sidebar-ledger-text");
  const fillEl = document.getElementById("sidebar-ledger-fill");
  let count = 0;
  try {
    const saved = JSON.parse(localStorage.getItem("cz-task-progress") || "{}");
    count = Object.keys(saved).filter((k) => saved[k]).length;
  } catch {
    count = 0;
  }
  if (textEl) textEl.textContent = `${count} / 6 Tasks Logged`;
  if (fillEl) fillEl.style.width = `${Math.round((count / 6) * 100)}%`;
};
window.updateHeaderProgress();
