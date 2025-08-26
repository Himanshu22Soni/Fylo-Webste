document.getElementById("theme-toggle").addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});

function setThemeByTime() {
  const hour = new Date().getHours();

  // Example rule: Dark mode after 7pm and before 7am
  if (hour >= 15 || hour < 7) {
    document.documentElement.classList.toggle("dark");
  }
}

// Run on page load
setThemeByTime();
