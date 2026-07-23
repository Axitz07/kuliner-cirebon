const RASA_USERS = {
  admin: { username: 'admin', password: 'admin123', name: 'Admin', role: 'admin', label: 'Kurator Budaya' },
  user: { username: 'user', password: 'user123', name: 'User', role: 'user', label: 'Penjelajah Kuliner' },
};

const CULINARY_DATA_URL = 'data/culinary.json';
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
  return rootPath(`detail.html?id=${encodeURIComponent(slug)}`);
}

function getSession() {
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
    window.location.href = rootPath('index.html');
    return null;
  }

  if (session.role !== 'admin' && window.location.pathname.endsWith('/data-master.html')) {
    window.location.href = rootPath('dashboard.html');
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
      window.location.href = rootPath('index.html');
    });
  });
}

function wireNavigation() {
  const navTargets = {
    Beranda: rootPath('dashboard.html'),
    'Data Master Kuliner': rootPath('data-master.html'),
    'Rekomendasi Kuliner': rootPath('dashboard.html#recommendations'),
    'Peta Lokasi Wisata': rootPath('dashboard.html#culinary-map'),
    'Tentang Kami': rootPath('dashboard.html#about'),
  };

  document.querySelectorAll('.sidebar-nav .nav-item').forEach((link) => {
    const label = link.textContent.trim();
    if (navTargets[label]) link.setAttribute('href', navTargets[label]);
  });
}

function restrictUserNavigation(session) {
  if (session.role === 'admin') return;
  document.querySelectorAll('a[href$="data-master.html"], a[href*="data-master.html#"], [data-admin-only]').forEach((link) => {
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

async function renderDashboardCatalog() {
  const grid = document.querySelector('#featuredCatalog');
  if (!grid) return;

  const items = await loadCulinaryData();
  const search = document.querySelector('#catalogSearch');
  const filter = document.querySelector('#categoryFilter');
  const count = document.querySelector('[data-catalog-count]');
  const categories = [...new Set(items.map((item) => item.category))];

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
      <td>${item.locations?.[0] ? item.locations[0].name : '-'}</td>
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

function itemFromForm() {
  const name = document.querySelector('#kulinerName').value.trim();
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const category = document.querySelector('#kulinerCategory').value;
  const imageInput = document.querySelector('#kulinerImage').value.trim();
  const locInput = document.querySelector('#kulinerLocation').value.trim();
  
  let locations = [];
  if (locInput) {
    const parts = locInput.split(',').map(p => p.trim());
    if (parts.length >= 3) {
      locations.push({
        name: parts[0],
        lat: parseFloat(parts[1]) || 0,
        lng: parseFloat(parts[2]) || 0
      });
    } else if (parts.length === 2) {
      locations.push({
        name: document.querySelector('#kulinerOrigin').value.trim() || 'Lokasi',
        lat: parseFloat(parts[0]) || 0,
        lng: parseFloat(parts[1]) || 0
      });
    }
  }

  return {
    slug,
    name,
    category,
    ingredient: document.querySelector('#kulinerIngredient').value.trim(),
    origin: document.querySelector('#kulinerOrigin').value.trim(),
    price: document.querySelector('#kulinerPrice').value.trim(),
    status: document.querySelector('#kulinerStatus').value,
    image: imageInput || 'assets/images/logo-boled-great.jpeg',
    badge: category,
    tags: [category],
    summary: `${name} adalah data kuliner Cirebon yang ditambahkan dari Data Master.`,
    history: 'Data sejarah belum dilengkapi.',
    highlights: ['Data baru dari admin.'],
    ingredients: [document.querySelector('#kulinerIngredient').value.trim()],
    serving: 'Cara penyajian belum dilengkapi.',
    uniques: ['Data masih bisa diperkaya.'],
    locations: locations,
    cultureNotes: 'Catatan budaya belum dilengkapi.',
  };
}

function openModal(item = null, index = '') {
  const modal = document.querySelector('#kulinerModal');
  if (!modal) return;
  document.querySelector('#kulinerModalTitle').textContent = item ? 'Edit Data Kuliner' : 'Tambah Data Kuliner';
  document.querySelector('#kulinerIndex').value = index;
  document.querySelector('#kulinerName').value = item?.name || '';
  document.querySelector('#kulinerImage').value = item?.image || '';
  document.querySelector('#kulinerCategory').value = item?.category || 'Berkuah';
  document.querySelector('#kulinerIngredient').value = item?.ingredient || '';
  document.querySelector('#kulinerOrigin').value = item?.origin || 'Kota Cirebon';
  
  if (item?.locations && item.locations.length > 0) {
    const loc = item.locations[0];
    document.querySelector('#kulinerLocation').value = `${loc.name}, ${loc.lat}, ${loc.lng}`;
  } else {
    document.querySelector('#kulinerLocation').value = '';
  }
  
  document.querySelector('#kulinerPrice').value = item?.price || '';
  document.querySelector('#kulinerStatus').value = item?.status || 'Aktif';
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
    if (action === 'delete') {
      const index = Number(target.dataset.index);
      const removed = items.splice(index, 1)[0];
      saveKulinerData(items);
      await renderDataMaster(session);
      showToast(`${removed.name} berhasil dihapus.`, 'danger');
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const items = await loadCulinaryData();
    const index = document.querySelector('#kulinerIndex').value;
    const item = itemFromForm();

    if (index === '') {
      items.unshift(item);
      showToast(`${item.name} berhasil ditambahkan.`);
    } else {
      items[Number(index)] = { ...items[Number(index)], ...item };
      showToast(`${item.name} berhasil diperbarui.`);
    }

    saveKulinerData(items);
    closeModal();
    await renderDataMaster(session);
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
