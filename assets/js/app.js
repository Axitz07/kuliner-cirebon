const RASA_USERS = {
  admin: { username: 'admin', password: 'admin123', name: 'Admin', role: 'admin', label: 'Kurator Budaya' },
  user: { username: 'user', password: 'user123', name: 'User', role: 'user', label: 'Penjelajah Kuliner' },
};

const CULINARY_DATA_URL = window.RASA_PHP_MODE ? 'api/culinary.php' : 'data/culinary.json';
const STORAGE_KEYS = {
  session: 'rasa_nusantara_session',
  data: 'rasa_nusantara_kuliner',
};

let culinaryCache = null;
let activeMap = null;
let mapMarkers = new Map();

function isDetailPage() {
  return window.location.pathname.includes('/pages/details/');
}

function rootPath(path) {
  return isDetailPage() ? `../../${path}` : path;
}

function dataPath() {
  return rootPath(CULINARY_DATA_URL);
}

function assetPath(path) {
  return rootPath(path);
}

function detailUrl(slug) {
  return rootPath(`${window.RASA_PHP_MODE ? 'detail.php' : 'detail.html'}?id=${encodeURIComponent(slug)}`);
}

function getSession() {
  if (window.RASA_PHP_MODE && window.RASA_SESSION) return window.RASA_SESSION;
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.session));
  } catch {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify({
    name: user.name,
    role: user.role,
    label: user.label,
  }));
}

function detectUserByCredentials(username, password) {
  return Object.values(RASA_USERS).find((user) => (
    user.username === username.trim() && user.password === password
  ));
}

function showToast(message, tone = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast--${tone}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.classList.add('is-visible'), 20);
  window.setTimeout(() => {
    toast.classList.remove('is-visible');
    window.setTimeout(() => toast.remove(), 220);
  }, 2300);
}

// Modal notifikasi pop-up (sukses/gagal/konfirmasi)
function showNotifModal(opts) {
  // opts: { type: 'success'|'danger'|'warning'|'confirm', title, message, onConfirm }
  const existing = document.querySelector('#notifModal');
  if (existing) existing.remove();

  const icons = {
    success: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>`,
    danger:  `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    warning: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    confirm: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  };

  const type = opts.type || 'success';
  const confirmBtn = opts.onConfirm
    ? `<button type="button" class="notif-btn notif-btn--danger" id="notifConfirmBtn">Hapus</button>`
    : '';
  const closeLabel = opts.onConfirm ? 'Batal' : 'Tutup';

  const modal = document.createElement('div');
  modal.id = 'notifModal';
  modal.className = 'notif-modal-backdrop';
  modal.innerHTML = `
    <div class="notif-modal notif-modal--${type}">
      <div class="notif-icon notif-icon--${type}">${icons[type]}</div>
      <h3 class="notif-title">${opts.title || ''}</h3>
      <p class="notif-message">${opts.message || ''}</p>
      <div class="notif-actions">
        ${confirmBtn}
        <button type="button" class="notif-btn notif-btn--close" id="notifCloseBtn">${closeLabel}</button>
      </div>
    </div>`;

  document.body.appendChild(modal);
  window.setTimeout(() => modal.classList.add('is-open'), 20);

  const close = () => {
    modal.classList.remove('is-open');
    window.setTimeout(() => modal.remove(), 250);
  };

  document.querySelector('#notifCloseBtn').addEventListener('click', close);
  if (opts.onConfirm) {
    document.querySelector('#notifConfirmBtn').addEventListener('click', () => {
      close();
      opts.onConfirm();
    });
  }
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
}

// Format harga: angka → "Rp X.XXX"
function formatHarga(value) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return '';
  return 'Rp ' + parseInt(digits, 10).toLocaleString('id-ID');
}

// Validasi form sebelum submit — return array pesan error
function validateKulinerForm() {
  const errors = [];
  const name = document.querySelector('#kulinerName')?.value.trim();
  const ingredient = document.querySelector('#kulinerIngredient')?.value.trim();
  const origin = document.querySelector('#kulinerOrigin')?.value.trim();
  const price = document.querySelector('#kulinerPrice')?.value.trim();

  if (!name) errors.push('Nama Kuliner wajib diisi.');
  if (!ingredient) errors.push('Bahan Utama wajib diisi.');
  if (!origin) errors.push('Asal Daerah wajib diisi.');
  if (!price) errors.push('Harga wajib diisi.');

  // tampilkan/hapus class error per field
  [
    ['#kulinerName', !name],
    ['#kulinerIngredient', !ingredient],
    ['#kulinerOrigin', !origin],
    ['#kulinerPrice', !price],
  ].forEach(([sel, isErr]) => {
    const el = document.querySelector(sel);
    if (el) el.classList.toggle('input-error', isErr);
  });

  return errors;
}

function isValidCulinaryData(items) {
  return Array.isArray(items) && items.every((item) => (
    item.slug
    && item.name
    && item.image
    && Array.isArray(item.tags)
    && Array.isArray(item.locations)
  ));
}

async function loadCulinaryData() {
  if (culinaryCache) return culinaryCache;

  const saved = localStorage.getItem(STORAGE_KEYS.data);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (isValidCulinaryData(parsed)) {
        culinaryCache = parsed;
        return culinaryCache;
      }
      localStorage.removeItem(STORAGE_KEYS.data);
    } catch {
      localStorage.removeItem(STORAGE_KEYS.data);
    }
  }

  try {
    const response = await fetch(dataPath());
    culinaryCache = await response.json();
    if (!isValidCulinaryData(culinaryCache)) {
      throw new Error('Format data kuliner tidak valid');
    }
    localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(culinaryCache));
  } catch (error) {
    culinaryCache = [];
    showToast('Data kuliner gagal dimuat. Coba jalankan lewat server lokal.', 'danger');
  }

  return culinaryCache;
}

function saveKulinerData(items) {
  culinaryCache = items;
  localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(items));
}

function normalizeCategory(category) {
  return category.toLowerCase().replace(/\s+/g, '-');
}

function categoryIcon(category) {
  return `<span class="td-cat-icon td-cat-icon--${normalizeCategory(category)}">${category.charAt(0)}</span>`;
}

function renderSharedChrome(session) {
  document.querySelectorAll('[data-shared-sidebar]').forEach((sidebar) => {
    sidebar.innerHTML = `
      <label for="sidebar-toggle" class="sidebar-close-btn" title="Tutup sidebar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </label>
      <div class="sidebar-header">
        <img src="${assetPath('assets/images/logo-boled-great.jpeg')}" alt="Logo" class="sidebar-logo-img">
        <div class="sidebar-brand">
          <span class="sidebar-brand-name">Rasa Nusantara</span>
          <span class="sidebar-brand-sub">Katalog Kuliner Cirebon</span>
        </div>
      </div>
      <div class="sidebar-profile">
        <div class="avatar">${session.name.charAt(0).toUpperCase()}</div>
        <div class="profile-info">
          <span class="profile-name">Hallo, ${session.name}</span>
          <span class="profile-role">${session.label}</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        <a href="${rootPath('dashboard.html')}" class="nav-item"><span class="nav-icon">⌂</span><span>Beranda</span></a>
        <a href="${rootPath('data-master.html')}" class="nav-item" data-admin-only><span class="nav-icon">≡</span><span>Data Master Kuliner</span></a>
        <a href="${rootPath('dashboard.html#recommendations')}" class="nav-item"><span class="nav-icon">★</span><span>Rekomendasi Kuliner</span></a>
        <a href="${rootPath('dashboard.html#culinary-map')}" class="nav-item"><span class="nav-icon">⌖</span><span>Peta Lokasi Wisata</span></a>
        <a href="${rootPath('dashboard.html#about')}" class="nav-item"><span class="nav-icon">i</span><span>Tentang Kami</span></a>
      </nav>
      <div class="sidebar-footer">
        <a href="${rootPath('index.html')}" class="sidebar-logout">Logout</a>
      </div>`;
  });

  document.querySelectorAll('[data-shared-topbar]').forEach((topbar) => {
    const title = document.body.dataset.pageTitle || 'Beranda';
    topbar.innerHTML = `
      <div class="topbar-left">
        <label for="sidebar-toggle" class="sidebar-open-btn" title="Buka sidebar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </label>
        <div>
          <h1 class="topbar-title">${title}</h1>
          <span class="topbar-breadcrumb">Dashboard / ${title}</span>
        </div>
      </div>
      <div class="topbar-right">
        <span class="topbar-date"></span>
        <a href="${rootPath('index.html')}" class="btn-logout-top">Logout</a>
      </div>`;
  });

  document.querySelectorAll('.avatar').forEach((node) => {
    node.textContent = session.name.charAt(0).toUpperCase();
  });
  document.querySelectorAll('.profile-name').forEach((node) => {
    node.textContent = `Hallo, ${session.name}`;
  });
  document.querySelectorAll('.profile-role').forEach((node) => {
    node.textContent = session.label;
  });
  document.querySelectorAll('.topbar-date').forEach((node) => {
    node.textContent = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  });
}

function handleLogin() {
  const form = document.querySelector('#loginForm');
  if (!form) return;

  // Toggle show/hide password
  const toggleBtn = document.querySelector('#togglePassword');
  const passwordInput = document.querySelector('#password');
  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', () => {
      const isHidden = passwordInput.type === 'password';
      passwordInput.type = isHidden ? 'text' : 'password';
      toggleBtn.querySelector('.eye-off').style.display = isHidden ? 'none' : '';
      toggleBtn.querySelector('.eye-on').style.display = isHidden ? '' : 'none';
      toggleBtn.setAttribute('aria-label', isHidden ? 'Sembunyikan password' : 'Tampilkan password');
    });
  }

  const username = document.querySelector('#username');
  const password = document.querySelector('#password');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const selected = detectUserByCredentials(username.value, password.value);

    if (!selected) {
      showToast('Username atau password belum cocok.', 'danger');
      return;
    }

    setSession(selected);
    window.location.href = rootPath('dashboard.html');
  });
}

function guardAppPage() {
  if (!document.body.classList.contains('app-body')) return null;
  const session = getSession();

  if (!session) {
    window.location.href = rootPath(window.RASA_PHP_MODE ? 'index.php' : 'index.html');
    return null;
  }

  if (session.role !== 'admin' && (window.location.pathname.endsWith('/data-master.html') || window.location.pathname.endsWith('/data-master.php'))) {
    window.location.href = rootPath(window.RASA_PHP_MODE ? 'dashboard.php' : 'dashboard.html');
    return null;
  }

  document.body.classList.toggle('role-admin', session.role === 'admin');
  document.body.classList.toggle('role-user', session.role !== 'admin');
  renderSharedChrome(session);
  return session;
}

function wireLogout() {
  document.querySelectorAll('.sidebar-logout, .btn-logout-top').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      localStorage.removeItem(STORAGE_KEYS.session);
      window.location.href = rootPath(window.RASA_PHP_MODE ? 'auth/logout.php' : 'index.html');
    });
  });
}

function wireNavigation() {
  const extension = window.RASA_PHP_MODE ? 'php' : 'html';
  const navTargets = {
    Beranda: rootPath(`dashboard.${extension}`),
    'Data Master Kuliner': rootPath(`data-master.${extension}`),
    'Rekomendasi Kuliner': rootPath(`dashboard.${extension}#recommendations`),
    'Peta Lokasi Wisata': rootPath(`dashboard.${extension}#culinary-map`),
    'Tentang Kami': rootPath(`dashboard.${extension}#about`),
  };

  document.querySelectorAll('.sidebar-nav .nav-item').forEach((link) => {
    const label = link.textContent.trim();
    if (navTargets[label]) link.setAttribute('href', navTargets[label]);
  });
}

function restrictUserNavigation(session) {
  if (session.role === 'admin') return;
  document.querySelectorAll('a[href$="data-master.html"], a[href*="data-master.html#"], a[href$="data-master.php"], a[href*="data-master.php#"], [data-admin-only]').forEach((link) => {
    link.remove();
  });
}

function renderCatalogCard(item) {
  const image = assetPath(item.image);
  return `
    <article class="product-card" data-category="${item.category}">
      <div class="product-card-top">
        <img src="${image}" alt="${item.name}" class="product-card-img">
        <span class="product-badge">${item.badge || item.category}</span>
      </div>
      <div class="product-card-body">
        <h4>${item.name}</h4>
        <p>${item.summary}</p>
        <div class="product-meta">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>
        <div class="product-footer">
          <span class="product-origin">${item.origin}</span>
          <button type="button" class="product-detail-link product-map-link" data-focus-location="${item.slug}">Lihat peta</button>
          <a href="${detailUrl(item.slug)}" class="product-detail-link">Lihat detail</a>
        </div>
      </div>
    </article>`;
}

function renderDashboardStats(items) {
  const totalKuliner = items.length;
  const totalLokasi = items.reduce((sum, item) => sum + (item.locations?.length || 0), 0);
  const totalKategori = new Set(items.map((item) => item.category)).size;
  const aktifCount = items.filter((item) => item.status?.toLowerCase() === 'aktif').length;

  const set = (sel, val) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = val;
  };
  set('[data-stat="total-kuliner"]', totalKuliner);
  set('[data-stat="total-lokasi"]', totalLokasi);
  set('[data-stat="total-resep"]', totalKategori);
  set('[data-stat="total-rekomendasi"]', aktifCount);
}

async function renderDashboardCatalog() {
  const grid = document.querySelector('#featuredCatalog');
  if (!grid) return;

  const items = await loadCulinaryData();
  const search = document.querySelector('#catalogSearch');
  const filter = document.querySelector('#categoryFilter');
  const count = document.querySelector('[data-catalog-count]');
  const categories = [...new Set(items.map((item) => item.category))];

  renderDashboardStats(items);

  if (filter && filter.options.length <= 1) {
    categories.forEach((category) => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      filter.appendChild(option);
    });
  }

  const paint = () => {
    const keyword = (search?.value || '').toLowerCase();
    const category = filter?.value || 'all';
    const filtered = items.filter((item) => {
      const text = `${item.name} ${item.category} ${item.origin} ${item.summary}`.toLowerCase();
      return text.includes(keyword) && (category === 'all' || item.category === category);
    });
    grid.innerHTML = filtered.map(renderCatalogCard).join('') || '<p class="empty-state">Belum ada kuliner yang cocok.</p>';
    if (count) count.textContent = filtered.length;
  };

  search?.addEventListener('input', paint);
  filter?.addEventListener('change', paint);
  paint();
}

async function renderDataMaster(session) {
  const tableBody = document.querySelector('.data-table tbody');
  const form = document.querySelector('#kulinerForm');
  if (!tableBody || !form) return;

  const isAdmin = session?.role === 'admin';
  const items = await loadCulinaryData();
  tableBody.innerHTML = items.map((item, index) => {
    const statusClass = item.status.toLowerCase() === 'aktif' ? 'status-aktif' : 'status-nonaktif';
    const adminActions = isAdmin
      ? `<button type="button" class="btn-edit" data-action="edit" data-index="${index}">Edit</button>
         <button type="button" class="btn-hapus" data-action="delete" data-index="${index}">Hapus</button>`
      : '<span class="role-note">Mode baca</span>';

    return `<tr>
      <td class="td-no">${index + 1}</td>
      <td><img src="${assetPath(item.image)}" alt="${item.name}" style="width: 48px; height: 48px; object-fit: cover; border-radius: 6px;"></td>
      <td class="td-name">${categoryIcon(item.category)}<span>${item.name}</span></td>
      <td><span class="badge badge-${normalizeCategory(item.category)}">${item.category}</span></td>
      <td>${item.ingredient}</td>
      <td>${item.origin}</td>
      <td class="td-lokasi">${item.locations?.length ? item.locations.map((l) => l.name).join(', ') : '-'}</td>
      <td class="td-price">${item.price}</td>
      <td><span class="status ${statusClass}">${item.status}</span></td>
      <td class="td-aksi">
        <a href="${detailUrl(item.slug)}" class="btn-detail">Detail</a>
        <a href="https://www.openstreetmap.org/search?query=${encodeURIComponent(`${item.name} ${item.origin}`)}" target="_blank" rel="noopener" class="btn-route">Rute</a>
        ${adminActions}
      </td>
    </tr>`;
  }).join('');

  document.querySelector('.table-subtitle strong').textContent = items.length;
  document.querySelector('.table-info').textContent = `Menampilkan 1 - ${items.length} dari ${items.length} data`;
  document.querySelector('[data-action="create"]')?.classList.toggle('is-hidden', !isAdmin);
}

function buildLocationRowHtml(loc) {
  const name = loc ? loc.name : '';
  const lat = loc ? loc.lat : '';
  const lng = loc ? loc.lng : '';
  return `
    <div class="loc-row">
      <input type="text" class="loc-name" placeholder="Nama Tempat" value="${name}">
      <input type="number" class="loc-lat" placeholder="Latitude" step="any" value="${lat}">
      <input type="number" class="loc-lng" placeholder="Longitude" step="any" value="${lng}">
      <button type="button" class="btn-remove-loc" data-action="remove-location" title="Hapus lokasi">&times;</button>
    </div>`;
}

function renderLocationRows(locations) {
  const container = document.querySelector('#locationRows');
  if (!container) return;
  const rows = (locations && locations.length > 0) ? locations : [null];
  container.innerHTML = rows.map(buildLocationRowHtml).join('');
}

function itemFromForm() {
  const name = document.querySelector('#kulinerName').value.trim();
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const category = document.querySelector('#kulinerCategory').value;
  const imageInput = document.querySelector('#kulinerImage').value.trim();

  const locations = Array.from(document.querySelectorAll('#locationRows .loc-row'))
    .map((row) => ({
      name: row.querySelector('.loc-name').value.trim(),
      lat: parseFloat(row.querySelector('.loc-lat').value) || 0,
      lng: parseFloat(row.querySelector('.loc-lng').value) || 0,
    }))
    .filter((loc) => loc.name);

  // Helper: split textarea by comma → trimmed array, filter empty
  const splitArr = (sel) => (document.querySelector(sel)?.value || '')
    .split(',').map((s) => s.trim()).filter(Boolean);

  const ingredient = document.querySelector('#kulinerIngredient').value.trim();

  return {
    slug,
    name,
    category,
    ingredient,
    origin: document.querySelector('#kulinerOrigin').value.trim(),
    price: document.querySelector('#kulinerPrice').value.trim(),
    status: document.querySelector('#kulinerStatus').value,
    image: imageInput || 'assets/images/logo-boled-great.jpeg',
    badge: document.querySelector('#kulinerBadge')?.value.trim() || category,
    tags: [category],
    summary: document.querySelector('#kulinerSummary')?.value.trim()
      || `${name} adalah data kuliner Cirebon.`,
    history: document.querySelector('#kulinerHistory')?.value.trim()
      || 'Data sejarah belum dilengkapi.',
    highlights: splitArr('#kulinerHighlights').length
      ? splitArr('#kulinerHighlights') : ['Data baru dari admin.'],
    ingredients: splitArr('#kulinerIngredients').length
      ? splitArr('#kulinerIngredients') : [ingredient],
    serving: document.querySelector('#kulinerServing')?.value.trim()
      || 'Cara penyajian belum dilengkapi.',
    uniques: splitArr('#kulinerUniques').length
      ? splitArr('#kulinerUniques') : ['Data masih bisa diperkaya.'],
    locations,
    cultureNotes: document.querySelector('#kulinerCultureNotes')?.value.trim()
      || 'Catatan budaya belum dilengkapi.',
  };
}

function updateImagePreview(src) {
  const img = document.querySelector('#imgPreview');
  const empty = document.querySelector('#imgPreviewEmpty');
  if (!img || !empty) return;
  if (src) {
    img.src = assetPath(src);
    img.style.display = 'block';
    empty.style.display = 'none';
  } else {
    img.src = '';
    img.style.display = 'none';
    empty.style.display = 'block';
  }
}

function openModal(item = null, index = '') {
  const modal = document.querySelector('#kulinerModal');
  if (!modal) return;

  // Reset error states
  document.querySelectorAll('.input-error').forEach((el) => el.classList.remove('input-error'));

  document.querySelector('#kulinerModalTitle').textContent = item ? 'Edit Data Kuliner' : 'Tambah Data Kuliner';
  document.querySelector('#kulinerIndex').value = index;
  document.querySelector('#kulinerName').value = item?.name || '';
  document.querySelector('#kulinerCategory').value = item?.category || 'Berkuah';
  document.querySelector('#kulinerIngredient').value = item?.ingredient || '';
  document.querySelector('#kulinerOrigin').value = item?.origin || 'Kota Cirebon';
  document.querySelector('#kulinerPrice').value = item?.price || '';
  document.querySelector('#kulinerStatus').value = item?.status || 'Aktif';

  // Field-field detail halaman
  const setVal = (sel, val) => { const el = document.querySelector(sel); if (el) el.value = val || ''; };
  setVal('#kulinerBadge', item?.badge || '');
  setVal('#kulinerSummary', item?.summary || '');
  setVal('#kulinerHistory', item?.history || '');
  setVal('#kulinerHighlights', Array.isArray(item?.highlights) ? item.highlights.join(', ') : '');
  setVal('#kulinerIngredients', Array.isArray(item?.ingredients) ? item.ingredients.join(', ') : '');
  setVal('#kulinerServing', item?.serving || '');
  setVal('#kulinerUniques', Array.isArray(item?.uniques) ? item.uniques.join(', ') : '');
  setVal('#kulinerCultureNotes', item?.cultureNotes || '');

  const imageVal = item?.image || '';
  document.querySelector('#kulinerImage').value = imageVal;
  updateImagePreview(imageVal);

  renderLocationRows(item?.locations || []);

  // wire live preview on image input
  const imgInput = document.querySelector('#kulinerImage');
  imgInput.oninput = () => updateImagePreview(imgInput.value.trim());

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = document.querySelector('#kulinerModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

function wireDataMaster(session) {
  const form = document.querySelector('#kulinerForm');
  if (!form) return;

  document.addEventListener('click', async (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    const items = await loadCulinaryData();

    if (action === 'create') openModal();
    if (action === 'close-modal') closeModal();
    if (action === 'edit') openModal(items[Number(target.dataset.index)], target.dataset.index);
    if (action === 'add-location') {
      const container = document.querySelector('#locationRows');
      if (container) container.insertAdjacentHTML('beforeend', buildLocationRowHtml(null));
      return;
    }
    if (action === 'remove-location') {
      const row = target.closest('.loc-row');
      const container = document.querySelector('#locationRows');
      if (row && container && container.querySelectorAll('.loc-row').length > 1) {
        row.remove();
      } else if (row) {
        // jangan hapus row terakhir, cukup kosongkan isinya
        row.querySelectorAll('input').forEach((inp) => { inp.value = ''; });
      }
      return;
    }
    if (action === 'delete') {
      const index = Number(target.dataset.index);
      const itemToDelete = items[index];
      showNotifModal({
        type: 'confirm',
        title: 'Hapus Kuliner?',
        message: `"${itemToDelete.name}" akan dihapus permanen dari katalog.`,
        onConfirm: async () => {
          items.splice(index, 1);
          saveKulinerData(items);
          await renderDataMaster(session);
          await renderDashboardCatalog();
          showNotifModal({
            type: 'danger',
            title: 'Berhasil Dihapus',
            message: `"${itemToDelete.name}" telah dihapus dari katalog.`,
          });
        },
      });
    }
  });

  // Auto-format harga saat mengetik
  const priceInput = document.querySelector('#kulinerPrice');
  if (priceInput) {
    priceInput.addEventListener('input', () => {
      const formatted = formatHarga(priceInput.value);
      priceInput.value = formatted;
      priceInput.classList.toggle('input-error', !formatted);
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const errors = validateKulinerForm();
    if (errors.length > 0) {
      showNotifModal({
        type: 'warning',
        title: 'Form Belum Lengkap',
        message: errors.join('<br>'),
      });
      return;
    }

    const items = await loadCulinaryData();
    const index = document.querySelector('#kulinerIndex').value;
    const item = itemFromForm();
    const isEdit = index !== '';

    try {
      if (!isEdit) {
        items.unshift(item);
      } else {
        items[Number(index)] = { ...items[Number(index)], ...item };
      }
      saveKulinerData(items);
      closeModal();
      await renderDataMaster(session);
      await renderDashboardCatalog();
      showNotifModal({
        type: 'success',
        title: isEdit ? 'Berhasil Diperbarui' : 'Berhasil Ditambahkan',
        message: isEdit
          ? `"${item.name}" telah diperbarui di katalog.`
          : `"${item.name}" berhasil ditambahkan ke katalog.`,
      });
    } catch (err) {
      showNotifModal({
        type: 'danger',
        title: 'Gagal Menyimpan',
        message: 'Terjadi kesalahan saat menyimpan data. Coba lagi.',
      });
    }
  });
}

function focusMapLocation(slug) {
  const marker = mapMarkers.get(slug);
  if (!activeMap || !marker) return;
  activeMap.setView(marker.getLatLng(), 15);
  marker.openPopup();
  document.querySelector('#culinary-map')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function initLeafletMap() {
  const mapNode = document.querySelector('#culinary-map');
  if (!mapNode || typeof L === 'undefined') return;

  const items = await loadCulinaryData();
  activeMap = L.map(mapNode, { scrollWheelZoom: false }).setView([-6.72, 108.56], 13);
  mapMarkers = new Map();
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(activeMap);

  items.forEach((item) => {
    const location = item.locations?.[0];
    if (!location) return;
    const marker = L.marker([location.lat, location.lng])
      .addTo(activeMap)
      .bindPopup(`<strong>${location.name}</strong><br>${item.name}<br><a href="https://www.openstreetmap.org/directions?to=${location.lat}%2C${location.lng}" target="_blank" rel="noopener">Buka rute</a>`);
    mapMarkers.set(item.slug, marker);
  });

  const list = document.querySelector('#mapLocationList');
  if (list) {
    list.innerHTML = items.filter((item) => item.locations?.[0]).map((item, index) => (
      `<button type="button" data-focus-location="${item.slug}">
        <span>${index + 1}</span>
        <strong>${item.locations[0].name}</strong>
      </button>`
    )).join('');
  }
}

async function renderDynamicDetail() {
  const root = document.querySelector('#detailRoot');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('id');
  const items = await loadCulinaryData();
  const item = items.find((entry) => entry.slug === slug) || items[0];
  if (!item) {
    root.innerHTML = '<p class="empty-state">Data detail kuliner belum tersedia.</p>';
    return;
  }

  document.title = `${item.name} — Katalog Kuliner Cirebon`;
  document.body.dataset.pageTitle = item.name;
  document.querySelector('.topbar-title')?.replaceChildren(document.createTextNode(item.name));
  root.innerHTML = `
    <a href="${rootPath('dashboard.html')}" class="detail-back-link">‹ Kembali ke Katalog</a>
    <div class="detail-layout">
      <div class="detail-left">
        <div class="detail-img-wrap">
          <img src="${assetPath(item.image)}" alt="${item.name}" class="detail-img">
          <span class="product-badge">${item.badge || item.category}</span>
        </div>
        <div class="detail-meta-card">
          <div class="detail-meta-row"><span class="detail-meta-label">Kategori</span><span class="badge badge-${normalizeCategory(item.category)}">${item.category}</span></div>
          <div class="detail-meta-row"><span class="detail-meta-label">Asal Daerah</span><span class="detail-meta-val">${item.origin}</span></div>
          <div class="detail-meta-row"><span class="detail-meta-label">Harga Rata-rata</span><span class="detail-meta-price">${item.price}</span></div>
        </div>
      </div>
      <div class="detail-right">
        <h2 class="detail-title">${item.name}</h2>
        <div class="detail-section"><h3 class="detail-section-title">Sejarah</h3><p class="detail-text">${item.history}</p></div>
        <div class="detail-section"><h3 class="detail-section-title">Ciri Khas</h3><ul class="detail-list">${item.highlights.map((text) => `<li>${text}</li>`).join('')}</ul></div>
        <div class="detail-section"><h3 class="detail-section-title">Bahan Utama</h3><ul class="detail-list detail-list--bahan">${item.ingredients.map((text) => `<li>${text}</li>`).join('')}</ul></div>
        <div class="detail-section"><h3 class="detail-section-title">Cara Penyajian</h3><p class="detail-text">${item.serving}</p></div>
        <div class="detail-section"><h3 class="detail-section-title">Catatan Budaya</h3><p class="detail-text">${item.cultureNotes}</p></div>
      </div>
    </div>`;
}

document.addEventListener('click', (event) => {
  const focusButton = event.target.closest('[data-focus-location]');
  if (focusButton) {
    focusMapLocation(focusButton.dataset.focusLocation);
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  handleLogin();
  const session = guardAppPage();
  if (!session) return;

  wireNavigation();
  restrictUserNavigation(session);
  wireLogout();
  await renderDashboardCatalog();
  await renderDataMaster(session);
  wireDataMaster(session);
  await initLeafletMap();
});
