const themeToggle = document.querySelector('.theme-toggle');

themeToggle?.addEventListener('click', () => {
  const isDark = themeToggle.getAttribute('aria-pressed') !== 'true';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.querySelector('.theme-toggle-label').textContent = isDark
    ? 'Modo claro'
    : 'Modo oscuro';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
});
