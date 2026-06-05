// Feature: todo-list-life-dashboard
// storage.js — Abstraction layer for browser Local Storage

/**
 * Read a value from Local Storage by key.
 * Returns the parsed JSON value, or null if the key doesn't exist or parsing fails.
 * @param {string} key
 * @returns {*|null}
 */
function storageGet(key) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

/**
 * Write a value to Local Storage under the given key.
 * Serializes the value with JSON.stringify.
 * Displays an error toast to the user if the write fails.
 * @param {string} key
 * @param {*} value
 * @returns {boolean} true if successful, false otherwise
 */
function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    let message = 'Gagal menyimpan data.';
    if (e.name === 'QuotaExceededError') {
      message = 'Gagal menyimpan data: penyimpanan browser penuh.';
    } else if (e.name === 'SecurityError') {
      message = 'Gagal mengakses penyimpanan browser.';
    }
    showErrorToast(message);
    return false;
  }
}

/**
 * Display a temporary error toast message at the bottom of the screen.
 * The toast auto-dismisses after 3 seconds.
 * @param {string} message
 */
function showErrorToast(message) {
  const toast = document.getElementById('error-toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('visible');

  // Clear any existing dismiss timer
  if (toast._dismissTimer) {
    clearTimeout(toast._dismissTimer);
  }

  toast._dismissTimer = setTimeout(() => {
    toast.classList.remove('visible');
    toast._dismissTimer = null;
  }, 3000);
}
