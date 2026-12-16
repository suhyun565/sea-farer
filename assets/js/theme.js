// Loaded in <head> as a classic script so the theme is set before first paint.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("farer-theme"); } catch (e) { /* storage may be blocked */ }
  var dark = saved ? saved === "dark" : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
})();
