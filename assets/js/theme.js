(() => {
  const root = document.documentElement;

  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    root.dataset.theme =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
  } catch (error) {
    console.warn("Unable to read the saved theme preference.", error);
    root.dataset.theme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
  }

  function initializeThemeToggles() {
    const themeToggles = document.querySelectorAll("[data-theme-toggle]");

    function updateThemeControls(theme) {
      const isDark = theme === "dark";
      const themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) themeColor.content = isDark ? "#171916" : "#f7f5f0";

      themeToggles.forEach((toggle) => {
        toggle.setAttribute(
          "aria-label",
          `Switch to ${isDark ? "light" : "dark"} mode`,
        );
        toggle.setAttribute("aria-pressed", String(isDark));
        toggle.title = `Switch to ${isDark ? "light" : "dark"} mode`;
        toggle.querySelector(".theme-toggle-icon").textContent = isDark
          ? "🌙"
          : "☀️";
      });
    }

    updateThemeControls(root.dataset.theme);
    themeToggles.forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const theme = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = theme;
        updateThemeControls(theme);
        try {
          localStorage.setItem("portfolio-theme", theme);
        } catch (error) {
          console.warn("Unable to save the theme preference.", error);
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeThemeToggles, {
      once: true,
    });
  } else {
    initializeThemeToggles();
  }
})();
