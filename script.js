const toggle = document.getElementById("theme-toggle");
const modeLabel = document.getElementById("mode-label");
const resetBtn = document.getElementById("reset-pref");

function applyTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light");
    modeLabel.textContent = "Modo claro";
  } else {
    document.body.classList.remove("light");
    modeLabel.textContent = "Modo oscuro";
  }
}

function loadTheme() {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") {
    applyTheme(stored);
  } else {
    applyTheme("dark");
  }
}

function toggleTheme() {
  const isLight = document.body.classList.contains("light");
  const newTheme = isLight ? "dark" : "light";
  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
}

toggle.addEventListener("click", toggleTheme);

toggle.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleTheme();
  }
});

resetBtn.addEventListener("click", () => {
  localStorage.removeItem("theme");
  applyTheme("dark");
});

loadTheme();
