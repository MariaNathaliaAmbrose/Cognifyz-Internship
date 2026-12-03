/* =========================================================
   home.js – Interactive features for index.html
   1. Level roadmap tabs
   2. Persistent 6-task internship progress tracker
   3. Interactive tech stack explorer
   4. Apply Now modal & form validation
   ========================================================= */

// ----- 1. Level Roadmap Tabs -----
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-tab");
    tabButtons.forEach((b) => {
      const isMatch = b === btn;
      b.classList.toggle("active", isMatch);
      b.setAttribute("aria-selected", String(isMatch));
    });
    tabPanels.forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${target}`);
    });
  });
});

// ----- 2. Internship Task Checklist (persisted in localStorage) -----
const checklistBoxes = document.querySelectorAll("#task-checklist input[type='checkbox']");
const trackerBar = document.getElementById("tracker-bar");
const trackerPercent = document.getElementById("tracker-percent");

function loadChecklist() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem("cz-task-progress") || "{}");
  } catch {
    saved = {};
  }

  let doneCount = 0;
  checklistBoxes.forEach((box) => {
    const key = box.getAttribute("data-task");
    const isDone = Boolean(saved[key]);
    box.checked = isDone;
    box.closest(".task-check-item")?.classList.toggle("done", isDone);
    if (isDone) doneCount += 1;
  });

  const pct = checklistBoxes.length ? Math.round((doneCount / checklistBoxes.length) * 100) : 0;
  if (trackerBar) trackerBar.style.width = `${pct}%`;
  if (trackerPercent) trackerPercent.textContent = `${pct}%`;
  if (typeof window.updateHeaderProgress === "function") {
    window.updateHeaderProgress();
  }
}

checklistBoxes.forEach((box) => {
  box.addEventListener("change", () => {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem("cz-task-progress") || "{}");
    } catch {
      saved = {};
    }
    const key = box.getAttribute("data-task");
    saved[key] = box.checked;
    localStorage.setItem("cz-task-progress", JSON.stringify(saved));
    loadChecklist();
    if (box.checked && typeof window.showToast === "function") {
      window.showToast("Task marked as completed!");
    }
  });
});

loadChecklist();

// ----- 3. Interactive Tech Stack Explorer -----
const skillTags = document.querySelectorAll("#skill-tags .skill-tag");
const skillDetail = document.getElementById("skill-detail");

skillTags.forEach((tag) => {
  tag.addEventListener("click", () => {
    skillTags.forEach((t) => t.classList.remove("selected"));
    tag.classList.add("selected");
    if (skillDetail) {
      skillDetail.textContent = tag.getAttribute("data-desc") || "";
    }
  });
});

// ----- 4. Apply Now Modal -----
const applyModal = document.getElementById("apply-modal");
const applyClose = document.getElementById("apply-close");
const applyForm = document.getElementById("apply-form");
const applyStatus = document.getElementById("apply-status");

document.querySelectorAll("[data-open-apply]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (applyModal && typeof applyModal.showModal === "function") {
      applyModal.showModal();
    }
  });
});

if (applyClose && applyModal) {
  applyClose.addEventListener("click", () => applyModal.close());
  applyModal.addEventListener("click", (e) => {
    if (e.target === applyModal) applyModal.close();
  });
}

if (applyForm) {
  applyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("app-name")?.value.trim() || "";
    const email = document.getElementById("app-email")?.value.trim() || "";
    const track = document.getElementById("app-level")?.value || "";

    if (!name || !email || !email.includes("@")) {
      if (applyStatus) {
        applyStatus.textContent = "Please enter your full name and a valid email address.";
        applyStatus.classList.add("error");
      }
      return;
    }

    if (applyStatus) {
      applyStatus.classList.remove("error");
      applyStatus.textContent = `Application received for ${name} (${track}). Our team will reach out to ${email}.`;
    }
    if (typeof window.showToast === "function") {
      window.showToast(`Application submitted for ${name}!`);
    }
    applyForm.reset();
  });
}
