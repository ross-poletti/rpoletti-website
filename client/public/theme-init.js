// Runs before first paint (a blocking script in <head>) so the page never
// flashes the wrong theme. A saved choice wins; otherwise follow the system.
(function () {
  var theme;
  try {
    theme = localStorage.getItem("theme");
  } catch (error) {
    theme = null;
  }
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.dataset.theme = theme;
})();
