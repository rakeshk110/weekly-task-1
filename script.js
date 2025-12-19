const colorInput = document.getElementById("colorInput");
const colorBox = document.getElementById("colorBox");
const hexValue = document.getElementById("hexValue");
const rgbValue = document.getElementById("rgbValue");
const randomBtn = document.getElementById("randomBtn");
const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");

let history = JSON.parse(localStorage.getItem("colorHistory")) || [];

function hexToRgb(hex) {
  const r = parseInt(hex.substr(1, 2), 16);
  const g = parseInt(hex.substr(3, 2), 16);
  const b = parseInt(hex.substr(5, 2), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

function updateColor(hex) {
  colorBox.style.background = hex;
  hexValue.textContent = hex.toUpperCase();
  rgbValue.textContent = hexToRgb(hex);
  addToHistory(hex);
  renderHistory();
}

function addToHistory(hex) {
  // If hex exists, remove it so we can move it to front
  history = history.filter((h) => h.toLowerCase() !== hex.toLowerCase());
  // add newest to front
  history.unshift(hex);
  // keep only latest 12 entries to match 12-column single-row history
  if (history.length > 12) history = history.slice(0, 12);
  localStorage.setItem("colorHistory", JSON.stringify(history));
}

function renderHistory() {
  historyList.innerHTML = "";
  history.forEach((hex) => {
    const wrapper = document.createElement("div");
    const box = document.createElement("div");
    const code = document.createElement("div");

    box.className = "history-item";
    box.style.background = hex;
    code.className = "history-code";
    code.textContent = hex.toUpperCase();

    box.onclick = () => {
      colorInput.value = hex;
      updateColor(hex);
    };

    wrapper.appendChild(box);
    wrapper.appendChild(code);
    historyList.appendChild(wrapper);
  });
}

function randomColor() {
  const randomHex =
    "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
  colorInput.value = randomHex;
  updateColor(randomHex);
}

function copyText(type) {
  const text = type === "hex" ? hexValue.textContent : rgbValue.textContent;
  navigator.clipboard.writeText(text).then(() => {
    alert(type.toUpperCase() + " copied!");
  });
}

colorInput.addEventListener("input", (e) => updateColor(e.target.value));
randomBtn.addEventListener("click", randomColor);
clearHistory.addEventListener("click", () => {
  history = [];
  localStorage.removeItem("colorHistory");
  historyList.innerHTML = "";
});

renderHistory();
updateColor(colorInput.value);