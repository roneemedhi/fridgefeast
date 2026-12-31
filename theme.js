/* Theme init before first paint: saved choice wins, else OS preference. No FOUC. */
(function () {
  var theme = null;
  try { theme = localStorage.getItem('theme'); } catch (e) { /* storage unavailable */ }
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
})();
