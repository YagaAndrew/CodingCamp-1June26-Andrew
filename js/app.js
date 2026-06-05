// Feature: todo-list-life-dashboard
// app.js — Entry point: initialize all modules on DOMContentLoaded

document.addEventListener('DOMContentLoaded', () => {
  // Initialization order matters:
  // 1. Theme must be applied first to avoid flash of wrong theme
  // 2. Greeting sets up clock and user name display
  // 3. Timer sets up the Pomodoro countdown
  // 4. Todo loads tasks from storage and renders them
  // 5. QuickLinks loads links from storage and renders them

  initTheme();
  initGreeting();
  initTimer();
  initTodo();
  initQuickLinks();
});
