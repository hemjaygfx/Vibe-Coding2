const root = document.documentElement;
const toggleButton = document.getElementById("theme-toggle");
const toggleText = toggleButton.querySelector(".toggle-text");
const toggleIcon = toggleButton.querySelector(".toggle-icon");

const savedTheme = localStorage.getItem("vibe-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
}

function syncThemeButton() {
  const isDark = root.getAttribute("data-theme") === "dark";
  toggleText.textContent = isDark ? "Dark Mode" : "Light Mode";
  toggleIcon.textContent = isDark ? "🌙" : "🌞";
}

syncThemeButton();

toggleButton.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme");
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("vibe-theme", nextTheme);
  syncThemeButton();
});
