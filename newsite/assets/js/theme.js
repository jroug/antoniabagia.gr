// Restore a light palette before the first paint.
(() => {
  const palettes = ['ivory', 'sage', 'rose', 'botanical'];
  let palette = 'ivory';
  try {
    const saved = localStorage.getItem('antonia-palette');
    if (palettes.includes(saved)) palette = saved;
  } catch (_) { /* The default also works when storage is unavailable. */ }
  document.documentElement.dataset.theme = palette;
  document.documentElement.style.colorScheme = 'only light';
})();
