const themeToggle = document.querySelector('.theme-toggle');
const logo = document.querySelector('.logo-wrap img');
const themeColor = document.querySelector('meta[name="theme-color"]');

themeToggle?.addEventListener('click', () => {
  const isDark = themeToggle.getAttribute('aria-pressed') !== 'true';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.querySelector('.theme-toggle-label').textContent = isDark
    ? 'Modo claro'
    : 'Modo oscuro';
  themeToggle.querySelector('.theme-toggle-icon').textContent = isDark ? '☀' : '☾';
  logo.src = isDark ? 'assets/logo_oscuro.jpeg' : 'assets/logo_claro.jpeg';
  themeColor?.setAttribute('content', isDark ? '#130b20' : '#d9f1f5');
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
});
