/* =========================================================
   level2.js – Interactive enhancers for Level 2
   1. Live Bootstrap grid column switcher (2 / 3 / 4 columns)
   2. Live viewport width & CSS breakpoint indicator
   3. Responsive preview mode switcher (Desktop / Tablet / Mobile)
   ========================================================= */

// ----- 1. Bootstrap Column Switcher -----
const gridControlBtns = document.querySelectorAll("#bs-grid-controls button");
const bsColItems = document.querySelectorAll("#bs-responsive-row .bs-col-item");

gridControlBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const chosenCol = btn.getAttribute("data-cols");
    gridControlBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("cz-btn-primary", active);
      b.classList.toggle("cz-btn-ghost", !active);
    });
    bsColItems.forEach((col) => {
      col.classList.remove("col-lg-3", "col-lg-4", "col-lg-6");
      if (chosenCol) col.classList.add(chosenCol);
    });
  });
});

// ----- 2. Live Viewport Breakpoint Meter -----
const vpWidth = document.getElementById("vp-width");
const vpBp = document.getElementById("vp-bp");

function updateViewportMeter() {
  if (!vpWidth || !vpBp) return;
  const w = window.innerWidth;
  vpWidth.textContent = `${w}px`;
  if (w < 600) {
    vpBp.textContent = "Mobile (< 600px)";
  } else if (w < 960) {
    vpBp.textContent = "Tablet (600px – 959px)";
  } else {
    vpBp.textContent = "Desktop (≥ 960px)";
  }
}

updateViewportMeter();
window.addEventListener("resize", updateViewportMeter);

// ----- 3. Responsive Preview Simulator -----
const simBtns = document.querySelectorAll("#sim-controls button");
const frame = document.getElementById("responsive-frame");

simBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.getAttribute("data-sim");
    simBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("cz-btn-primary", active);
      b.classList.toggle("cz-btn-ghost", !active);
    });
    if (frame) {
      frame.classList.remove("mode-tablet", "mode-mobile");
      if (mode === "tablet") frame.classList.add("mode-tablet");
      if (mode === "mobile") frame.classList.add("mode-mobile");
    }
  });
});
