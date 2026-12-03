// Apply the saved theme before the page paints. Light is the default.
(() => {
  let theme = 'light';
  try {
    if (localStorage.getItem('antonia-theme') === 'dark') theme = 'dark';
  } catch (_) { /* Browsing without storage still supports theme switching. */ }
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme === 'dark' ? 'dark' : 'only light';
})();
