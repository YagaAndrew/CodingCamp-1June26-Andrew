// Feature: todo-list-life-dashboard
// theme.js — Light / Dark mode toggle

/**
 * Apply a theme to the document body by toggling the .dark class,
 * and update the toggle button label.
 * @param {'light'|'dark'} theme
 */
function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }

  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

/**
 * Toggle between light and dark mode, persist the preference.
 */
function toggleTheme() {
  const current = document.body.classList.contains('dark') ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  storageSet('theme', next);
  applyTheme(next);
}

/**
 * Initialize the theme module:
 * - Read saved theme from Local Storage
 * - Apply it (default: 'light')
 * - Wire up the toggle button
 */
function initTheme() {
  const saved = storageGet('theme');
  applyTheme(saved === 'dark' ? 'dark' : 'light');

  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    btn.addEventListener('click', toggleTheme);
  }
}
