// Feature: todo-list-life-dashboard
// quicklinks.js — Quick links CRUD operations and rendering

// ----- Internal State -----
let links = []; // QuickLink[]
const MAX_LINKS = 20;

function hasValidScheme(url) {
  return typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://'));
}

function normalizeUrl(url) {
  if (hasValidScheme(url)) return url;
  return 'https://' + url;
}

function persistLinks() {
  storageSet('quickLinks', links);
}

function renderLinks(linkList) {
  const listEl = document.getElementById('quicklinks-list');
  if (!listEl) return;

  listEl.innerHTML = '';

  linkList.forEach((link) => {
    const li = document.createElement('li');
    li.className = 'quicklink-item';
    li.dataset.id = link.id;

    li.innerHTML = '<a class="quicklink-anchor" href="' + escapeAttr(link.url) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(link.url) + '">' + escapeHtml(link.title) + '</a><button class="btn btn-danger" data-action="delete-link" data-id="' + link.id + '" aria-label="Hapus tautan ' + escapeHtml(link.title) + '">Hapus</button>';

    listEl.appendChild(li);
  });

  updateAddLinkButtonState();
}

function updateAddLinkButtonState() {
  const addBtn = document.getElementById('btn-add-link');
  const limitMsg = document.getElementById('quicklinks-limit-msg');

  if (!addBtn) return;

  if (links.length >= MAX_LINKS) {
    addBtn.disabled = true;
    if (limitMsg) limitMsg.classList.remove('hidden');
  } else {
    addBtn.disabled = false;
    if (limitMsg) limitMsg.classList.add('hidden');
  }
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function addLink(title, url) {
  const validationEl = document.getElementById('quicklinks-validation-msg');

  if (validationEl) validationEl.textContent = '';

  const trimmedTitle = (title || '').trim();
  const trimmedUrl = (url || '').trim();

  if (!trimmedTitle) {
    if (validationEl) validationEl.textContent = 'Kolom Judul tidak boleh kosong.';
    return;
  }

  if (!trimmedUrl) {
    if (validationEl) validationEl.textContent = 'Kolom URL tidak boleh kosong.';
    return;
  }

  if (links.length >= MAX_LINKS) {
    if (validationEl) validationEl.textContent = 'Batas maksimum 20 tautan telah tercapai.';
    updateAddLinkButtonState();
    return;
  }

  const link = {
    id: (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(),
    title: trimmedTitle,
    url: normalizeUrl(trimmedUrl),
    createdAt: Date.now(),
  };

  links.push(link);
  persistLinks();
  renderLinks(links);

  const titleInput = document.getElementById('input-link-title');
  const urlInput = document.getElementById('input-link-url');
  if (titleInput) titleInput.value = '';
  if (urlInput) urlInput.value = '';
}

function deleteLink(id) {
  links = links.filter((l) => l.id !== id);
  persistLinks();
  renderLinks(links);
}

function initQuickLinks() {
  const stored = storageGet('quickLinks');
  links = Array.isArray(stored) ? stored : [];

  renderLinks(links);

  const addBtn = document.getElementById('btn-add-link');
  const titleInput = document.getElementById('input-link-title');
  const urlInput = document.getElementById('input-link-url');

  if (addBtn && titleInput && urlInput) {
    addBtn.addEventListener('click', () => {
      addLink(titleInput.value, urlInput.value);
    });

    [titleInput, urlInput].forEach((input) => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addLink(titleInput.value, urlInput.value);
      });
    });
  }

  const listEl = document.getElementById('quicklinks-list');
  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="delete-link"]');
      if (!btn) return;
      deleteLink(btn.dataset.id);
    });
  }
}
