/* =========================================================
   level1.js – Level 1, Task 1 & Task 2 (JavaScript)
   1. Basic single-input form validation
   2. Color-changing button (vintage archival ink palette)
   3. Live clock + Time-based greeting alert
   4. Basic two-number addition calculator (+ history)
   ========================================================= */

// ---------- 1. Basic Single-Input Form ----------
const subscribeForm = document.getElementById("subscribe-form");
const nameInput = document.getElementById("name-input");
const formMessage = document.getElementById("form-message");

if (subscribeForm && nameInput && formMessage) {
  subscribeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();

    if (name === "") {
      formMessage.textContent = "Please enter your name before submitting.";
      formMessage.classList.add("error");
      return;
    }

    formMessage.classList.remove("error");
    formMessage.textContent = `Logged entry for ${name}. Submission recorded.`;
    if (typeof window.showToast === "function") {
      window.showToast(`Entry logged: ${name}`);
    }
    subscribeForm.reset();
  });
}

// ---------- 2. Color-Changing Button ----------
const colorBtn = document.getElementById("color-btn");
const colorRandomBtn = document.getElementById("color-random-btn");
const colorSwatch = document.getElementById("color-swatch");
const colorHex = document.getElementById("color-hex");

const palette = [
  { hex: "#1F3B2C", name: "Forest Pine" },
  { hex: "#6D272A", name: "Oxblood Wax" },
  { hex: "#9E7B3B", name: "Antique Brass" },
  { hex: "#2B4154", name: "Slate Ink" },
  { hex: "#4E6146", name: "Moss Olive" },
  { hex: "#7C4728", name: "Burnt Umber" },
];
let colorIndex = 0;

function applyButtonColor(hex, label) {
  if (colorBtn) {
    colorBtn.style.background = hex;
    colorBtn.style.borderColor = hex;
    colorBtn.textContent = label || `Ink: ${hex}`;
  }
  if (colorSwatch) colorSwatch.style.backgroundColor = hex;
  if (colorHex) colorHex.textContent = hex.toUpperCase();
}

if (colorBtn) {
  colorBtn.addEventListener("click", () => {
    colorIndex = (colorIndex + 1) % palette.length;
    const picked = palette[colorIndex];
    applyButtonColor(picked.hex, `Ink: ${picked.name}`);
  });
}

if (colorRandomBtn) {
  colorRandomBtn.addEventListener("click", () => {
    const randomHex = `#${Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0")}`;
    applyButtonColor(randomHex, `Ink: ${randomHex.toUpperCase()}`);
  });
}

// ---------- 3. Live Clock & Time-Based Greeting Alert ----------
const greetBtn = document.getElementById("greet-btn");
const greetingText = document.getElementById("greeting-text");
const liveClock = document.getElementById("live-clock");

function updateClock() {
  if (!liveClock) return;
  liveClock.textContent = new Date().toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);

function getTimeGreeting() {
  const now = new Date();
  const hour = now.getHours();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (hour >= 5 && hour < 12) return `Good morning! (${timeStr})`;
  if (hour >= 12 && hour < 17) return `Good afternoon! (${timeStr})`;
  if (hour >= 17 && hour < 21) return `Good evening! (${timeStr})`;
  return `Good night! (${timeStr})`;
}

if (greetBtn) {
  greetBtn.addEventListener("click", () => {
    const message = getTimeGreeting();
    if (greetingText) greetingText.textContent = message;
    alert(message);
  });
}

// ---------- 4. Basic Two-Number Addition Calculator ----------
const calcForm = document.getElementById("calc-form");
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const calcResult = document.getElementById("calc-result");
const calcHistory = document.getElementById("calc-history");
const calcClear = document.getElementById("calc-clear");

if (calcForm && num1Input && num2Input && calcResult) {
  calcForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (num1Input.value === "" || num2Input.value === "") {
      calcResult.textContent = "Please enter both numbers.";
      calcResult.classList.add("error");
      return;
    }

    const a = Number(num1Input.value);
    const b = Number(num2Input.value);
    const sum = Math.round((a + b) * 1e10) / 1e10;

    calcResult.classList.remove("error");
    calcResult.textContent = `${a} + ${b} = ${sum}`;

    if (calcHistory) {
      const li = document.createElement("li");
      li.textContent = `• ${a} + ${b} = ${sum}`;
      calcHistory.prepend(li);
      while (calcHistory.children.length > 3) {
        calcHistory.lastElementChild.remove();
      }
    }
  });
}

if (calcClear && calcForm && calcResult) {
  calcClear.addEventListener("click", () => {
    calcForm.reset();
    calcResult.textContent = "";
    calcResult.classList.remove("error");
  });
}
