// Feature: todo-list-life-dashboard
// timer.js — Pomodoro focus timer (25 minutes)

// ----- Internal State -----
let timerIntervalId = null;
let timerRemainingSeconds = 1500; // 25 * 60

/**
 * Format a total-seconds value into "MM:SS" (two-digit each).
 * @param {number} totalSeconds - Integer value 0–1500
 * @returns {string}
 */
function formatTimerDisplay(totalSeconds) {
  const mm = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const ss = String(totalSeconds % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/**
 * Update the timer display element in the DOM.
 */
function updateTimerDisplay() {
  const el = document.getElementById('timer-display');
  if (el) el.textContent = formatTimerDisplay(timerRemainingSeconds);
}

/**
 * Set the enabled/disabled state of the timer control buttons.
 * @param {boolean} isRunning
 */
function updateTimerButtons(isRunning) {
  const startBtn = document.getElementById('btn-timer-start');
  const stopBtn = document.getElementById('btn-timer-stop');

  if (startBtn) startBtn.disabled = isRunning;
  if (stopBtn) stopBtn.disabled = !isRunning;
}

/**
 * Show or hide the session-complete notification.
 * @param {boolean} visible
 */
function setTimerNotification(visible) {
  const el = document.getElementById('timer-notification');
  if (!el) return;
  if (visible) {
    el.classList.remove('hidden');
  } else {
    el.classList.add('hidden');
  }
}

/**
 * Start the countdown timer.
 * Does nothing if already running or if time has reached 0.
 */
function startTimer() {
  if (timerIntervalId !== null) return; // Already running
  if (timerRemainingSeconds <= 0) return; // Nothing to count down

  setTimerNotification(false);
  updateTimerButtons(true);

  timerIntervalId = setInterval(() => {
    timerRemainingSeconds -= 1;
    updateTimerDisplay();

    if (timerRemainingSeconds <= 0) {
      clearInterval(timerIntervalId);
      timerIntervalId = null;
      updateTimerButtons(false);
      setTimerNotification(true);
    }
  }, 1000);
}

/**
 * Stop the countdown timer, preserving the remaining time.
 */
function stopTimer() {
  if (timerIntervalId !== null) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
  updateTimerButtons(false);
}

/**
 * Reset the timer to 25:00 and cancel any active interval.
 */
function resetTimer() {
  clearInterval(timerIntervalId);
  timerIntervalId = null;
  timerRemainingSeconds = 1500;
  setTimerNotification(false);
  updateTimerDisplay();
  updateTimerButtons(false);
}

/**
 * Initialize the timer module: set the initial display and button states,
 * then wire up Start/Stop/Reset button event listeners.
 */
function initTimer() {
  updateTimerDisplay();
  updateTimerButtons(false);

  const startBtn = document.getElementById('btn-timer-start');
  const stopBtn = document.getElementById('btn-timer-stop');
  const resetBtn = document.getElementById('btn-timer-reset');

  if (startBtn) startBtn.addEventListener('click', startTimer);
  if (stopBtn) stopBtn.addEventListener('click', stopTimer);
  if (resetBtn) resetBtn.addEventListener('click', resetTimer);
}
