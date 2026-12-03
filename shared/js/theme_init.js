(() => {
  const themes = ["blue", "dark-green", "cosmic-orange", "burgundy", "yellow", "plum"];

  let theme = "blue";
  let mode = "light";

  try {
    const savedTheme = localStorage.getItem("theme");
    const savedMode = localStorage.getItem("mode");

    if (themes.includes(savedTheme)) {
      theme = savedTheme;
    }

    if (savedMode === "dark") {
      mode = "dark";
    }
  } catch (e) {}

  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.mode = mode;
})();