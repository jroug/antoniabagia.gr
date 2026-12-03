'use strict';
document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (toggle && navigation) {
  toggle.hidden = false;
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  };
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('open', !isOpen);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
}
// Keep linked service descriptions visible when entering from another page.
function openLinkedSection() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  if (target instanceof HTMLDetailsElement) target.open = true;
}
openLinkedSection();
window.addEventListener('hashchange', openLinkedSection);
document.querySelectorAll('[data-year]').forEach((item) => {
  item.textContent = String(new Date().getFullYear());
});

const palettePicker = document.querySelector('.palette-picker');
if (palettePicker) {
  const colors = {ivory: '#fcf7e9', sage: '#f0f5ed', rose: '#fcf1f0', botanical: '#fcf7f4'};
  const buttons = palettePicker.querySelectorAll('[data-palette]');
  const applyPalette = (palette) => {
    if (!Object.hasOwn(colors, palette)) return;
    document.documentElement.dataset.theme = palette;
    document.documentElement.style.colorScheme = 'only light';
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.palette === palette));
    });
    document.querySelector('meta[name="theme-color"]').content = colors[palette];
    document.querySelector('meta[name="color-scheme"]').content = 'only light';
  };
  palettePicker.hidden = false;
  applyPalette(document.documentElement.dataset.theme || 'ivory');
  buttons.forEach((button) => button.addEventListener('click', () => {
    const palette = button.dataset.palette;
    applyPalette(palette);
    try { localStorage.setItem('antonia-palette', palette); } catch (_) {}
  }));
}
