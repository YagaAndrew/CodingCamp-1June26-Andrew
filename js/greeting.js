// Feature: todo-list-life-dashboard
// greeting.js — Personal greeting, clock, and date display

/**
 * Return the appropriate greeting string based on the hour (0–23).
 * @param {number} hour - Integer hour value 0–23
 * @returns {string} Greeting text
 */
function getGreetingText(hour) {
  if (hour >= 5 && hour <= 11) return 'Selamat Pagi';
  if (hour >= 12 && hour <= 14) return 'Selamat Siang';
  if (hour >= 15 && hour <= 17) return 'Selamat Sore';
  return 'Selamat Malam'; // covers 0–4 and 18–23
}

/**
 * Format a Date object into "HH:MM:SS" (two-digit each component).
 * @param {Date} date
 * @returns {string}
 */
function formatTime(date) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

/**
 * Format a Date object into "DD/MM/YYYY".
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/**
 * Update the greeting display elements with the current time, date, and greeting.
 */
function updateGreetingDisplay() {
  const now = new Date();
  const timeEl = document.getElementById('greeting-time');
  const dateEl = document.getElementById('greeting-date');
  const greetingTextEl = document.getElementById('greeting-text');
  const greetingNameEl = document.getElementById('greeting-name');

  if (timeEl) timeEl.textContent = formatTime(now);
  if (dateEl) dateEl.textContent = formatDate(now);

  if (greetingTextEl && greetingNameEl) {
    const greet = getGreetingText(now.getHours());
    const name = storageGet('userName') || 'Nama Kamu';
    greetingTextEl.innerHTML = `${greet}, <span id="greeting-name">${name}</span>!`;
  }
}

/**
 * Save the user's name to Local Storage and update the greeting immediately.
 * If name is empty or whitespace-only, stores empty string and displays "Nama Kamu".
 * @param {string} name
 */
function saveUserName(name) {
  const trimmed = name.trim();
  storageSet('userName', trimmed);
  updateGreetingDisplay();
}

/**
 * Initialize the greeting module:
 * - Load stored name and display it
 * - Start a 1-second interval to update time, date, and greeting text
 */
function initGreeting() {
  updateGreetingDisplay();
  setInterval(updateGreetingDisplay, 1000);

  const saveBtn = document.getElementById('btn-save-name');
  const nameInput = document.getElementById('input-username');

  if (saveBtn && nameInput) {
    // Pre-fill input with stored name
    const stored = storageGet('userName');
    if (stored) nameInput.value = stored;

    saveBtn.addEventListener('click', () => {
      saveUserName(nameInput.value);
    });

    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        saveUserName(nameInput.value);
      }
    });
  }
}
