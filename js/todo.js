// Feature: todo-list-life-dashboard
// todo.js — To-do list CRUD operations and rendering

// ----- Internal State -----
let tasks = []; // Task[]

/**
 * Validate that text is non-empty and not whitespace-only.
 * @param {string} text
 * @returns {boolean}
 */
function isValidText(text) {
  return typeof text === 'string' && text.trim().length > 0;
}

/**
 * Persist the current tasks array to Local Storage.
 */
function persistTasks() {
  storageSet('tasks', tasks);
}

/**
 * Render the task list to the DOM.
 * Uses event delegation on the parent <ul>.
 * @param {Array} taskList
 */
function renderTasks(taskList) {
  const listEl = document.getElementById('todo-list');
  if (!listEl) return;

  listEl.innerHTML = '';

  taskList.forEach((task) => {
    const li = document.createElement('li');
    li.className = `todo-item${task.completed ? ' completed' : ''}`;
    li.dataset.id = task.id;

    li.innerHTML = `
      <button class="todo-item-checkbox btn-icon" data-action="toggle" data-id="${task.id}" aria-label="${task.completed ? 'Tandai belum selesai' : 'Tandai selesai'}">
        ${task.completed ? '✓' : ''}
      </button>
      <span class="todo-item-text">${escapeHtml(task.text)}</span>
      <div class="todo-item-actions">
        <button class="btn btn-secondary" style="font-size:0.8rem;padding:4px 8px;" data-action="edit" data-id="${task.id}" aria-label="Edit tugas">Edit</button>
        <button class="btn btn-danger" data-action="delete" data-id="${task.id}" aria-label="Hapus tugas">Hapus</button>
      </div>
    `;

    listEl.appendChild(li);
  });
}

/**
 * Escape HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Add a new task. Validates input, creates Task object, saves, and re-renders.
 * @param {string} text
 */
function addTask(text) {
  const validationEl = document.getElementById('todo-validation-msg');

  if (!isValidText(text)) {
    if (validationEl) validationEl.textContent = 'Tugas tidak boleh kosong.';
    return;
  }

  if (validationEl) validationEl.textContent = '';

  const task = {
    id: (typeof crypto !== 'undefined' && crypto.randomUUID)
      ? crypto.randomUUID()
      : Date.now().toString(),
    text: text.trim(),
    completed: false,
    createdAt: Date.now(),
  };

  tasks.push(task);
  persistTasks();

  const sortEl = document.getElementById('select-sort');
  const sortValue = sortEl ? sortEl.value : 'default';
  renderTasks(sortValue === 'status' ? getSortedTasks() : tasks);

  // Clear input
  const inputEl = document.getElementById('input-todo');
  if (inputEl) inputEl.value = '';
}

/**
 * Toggle the completed status of a task by id.
 * @param {string} id
 */
function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    persistTasks();
    const sortEl = document.getElementById('select-sort');
    const sortValue = sortEl ? sortEl.value : 'default';
    renderTasks(sortValue === 'status' ? getSortedTasks() : tasks);
  }
}

/**
 * Activate inline edit mode on a task item in the DOM.
 * @param {string} id
 */
function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  const li = document.querySelector(`[data-id="${id}"].todo-item`);
  if (!li) return;

  li.innerHTML = `
    <input class="todo-item-edit-input" type="text" value="${escapeHtml(task.text)}" aria-label="Edit teks tugas" />
    <div class="todo-item-actions">
      <button class="btn btn-primary" style="font-size:0.8rem;padding:4px 8px;" data-action="save-edit" data-id="${id}" aria-label="Simpan edit">Simpan</button>
      <button class="btn btn-secondary" style="font-size:0.8rem;padding:4px 8px;" data-action="cancel-edit" data-id="${id}" aria-label="Batal edit">Batal</button>
    </div>
    <div class="todo-item-validation" data-edit-validation="${id}"></div>
  `;

  const editInput = li.querySelector('.todo-item-edit-input');
  if (editInput) {
    editInput.focus();
    editInput.select();

    editInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveTaskEdit(id, editInput.value);
      if (e.key === 'Escape') cancelTaskEdit(id);
    });
  }
}

/**
 * Save an edit to a task, validating that new text is non-empty.
 * @param {string} id
 * @param {string} newText
 */
function saveTaskEdit(id, newText) {
  const validationEl = document.querySelector(`[data-edit-validation="${id}"]`);

  if (!isValidText(newText)) {
    if (validationEl) validationEl.textContent = 'Teks tugas tidak boleh kosong.';
    return;
  }

  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.text = newText.trim();
    persistTasks();
    const sortEl = document.getElementById('select-sort');
    const sortValue = sortEl ? sortEl.value : 'default';
    renderTasks(sortValue === 'status' ? getSortedTasks() : tasks);
  }
}

/**
 * Cancel an in-progress edit, restoring the task's original display.
 * @param {string} id
 */
function cancelTaskEdit(id) {
  const sortEl = document.getElementById('select-sort');
  const sortValue = sortEl ? sortEl.value : 'default';
  renderTasks(sortValue === 'status' ? getSortedTasks() : tasks);
}

/**
 * Delete a task by id.
 * @param {string} id
 */
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  persistTasks();
  const sortEl = document.getElementById('select-sort');
  const sortValue = sortEl ? sortEl.value : 'default';
  renderTasks(sortValue === 'status' ? getSortedTasks() : tasks);
}

/**
 * Return a sorted copy of tasks: incomplete tasks first, then completed.
 * Does NOT mutate the original tasks array.
 * @returns {Array}
 */
function getSortedTasks() {
  return [...tasks].sort((a, b) => {
    if (a.completed === b.completed) return 0;
    return a.completed ? 1 : -1;
  });
}

/**
 * Re-render with status-based sort (incomplete first, complete last).
 * Does not alter the stored data order.
 */
function sortTasksByStatus() {
  renderTasks(getSortedTasks());
}

/**
 * Initialize the todo module: load from storage, render, and wire up events.
 */
function initTodo() {
  const stored = storageGet('tasks');
  tasks = Array.isArray(stored) ? stored : [];

  renderTasks(tasks);

  // Wire up the Add button and Enter key on input
  const addBtn = document.getElementById('btn-add-todo');
  const inputEl = document.getElementById('input-todo');

  if (addBtn && inputEl) {
    addBtn.addEventListener('click', () => addTask(inputEl.value));
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addTask(inputEl.value);
    });
  }

  // Wire up sort selector
  const sortEl = document.getElementById('select-sort');
  if (sortEl) {
    sortEl.addEventListener('change', () => {
      if (sortEl.value === 'status') {
        sortTasksByStatus();
      } else {
        renderTasks(tasks);
      }
    });
  }

  // Event delegation on the list for toggle, edit, save-edit, cancel-edit, delete
  const listEl = document.getElementById('todo-list');
  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      const id = btn.dataset.id;

      if (action === 'toggle') toggleTask(id);
      else if (action === 'edit') editTask(id);
      else if (action === 'save-edit') {
        const li = btn.closest('.todo-item');
        const input = li ? li.querySelector('.todo-item-edit-input') : null;
        saveTaskEdit(id, input ? input.value : '');
      } else if (action === 'cancel-edit') cancelTaskEdit(id);
      else if (action === 'delete') deleteTask(id);
    });
  }
}
