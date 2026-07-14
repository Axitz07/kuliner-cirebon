const RASA_USERS = {
  admin: { username: 'admin', password: 'admin123', name: 'Admin', role: 'admin', label: 'Kurator Budaya' },
  user: { username: 'user', password: 'user123', name: 'User', role: 'user', label: 'Penjelajah Kuliner' },
};

const STORAGE_KEYS = {
  session: 'rasa_nusantara_session',
  data: 'rasa_nusantara_kuliner',
};

const DETAIL_LINKS = {
  'Empal Gentong': 'detail-empal-gentong.html',
  'Nasi Jamblang': 'detail-nasi-jamblang.html',
  'Nasi Lengko': 'detail-nasi-lengko.html',
  Docang: 'detail-docang.html',
  'Tahu Gejrot': 'detail-tahu-gejrot.html',
  'Mie Koclok': 'detail-mie-koclok.html',
};

const MAP_LOCATIONS = [
  { name: 'Empal Gentong H. Apud', food: 'Empal Gentong', lat: -6.7357, lng: 108.5528 },
  { name: 'Nasi Jamblang Ibu Nur', food: 'Nasi Jamblang', lat: -6.7147, lng: 108.5568 },
  { name: 'Mie Koclok Panjunan', food: 'Mie Koclok', lat: -6.7154, lng: 108.5633 },
  { name: 'Tahu Gejrot Kanoman', food: 'Tahu Gejrot', lat: -6.7219, lng: 108.5682 },
  { name: 'Docang Cirebon Kota', food: 'Docang', lat: -6.7193, lng: 108.5608 },
  { name: 'Nasi Lengko Pagongan', food: 'Nasi Lengko', lat: -6.7173, lng: 108.5576 },
];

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

function handleLogin() {
  const form = document.querySelector('#loginForm');
  if (!form) return;

  const username = document.querySelector('#username');
  const password = document.querySelector('#password');
  const role = document.querySelector('#role');

  document.querySelectorAll('[data-fill-login]').forEach((button) => {
    button.addEventListener('click', () => {
      const user = RASA_USERS[button.dataset.fillLogin];
      username.value = user.username;
      password.value = user.password;
      role.value = user.role;
      document.querySelectorAll('[data-fill-login]').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const selected = RASA_USERS[role.value];
    const valid = selected && username.value.trim() === selected.username && password.value === selected.password;

    if (!valid) {
      showToast('Username, password, atau role belum cocok.', 'danger');
      return;
    }

    setSession(selected);
    window.location.href = 'dashboard.html';
  });
}

function guardAppPage() {
  if (!document.body.classList.contains('app-body')) return null;
  const session = getSession();

  if (!session) {
    window.location.href = 'index.html';
    return null;
  }

  document.body.classList.toggle('role-admin', session.role === 'admin');
  document.body.classList.toggle('role-user', session.role !== 'admin');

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

  return session;
}

function wireLogout() {
  document.querySelectorAll('.sidebar-logout, .btn-logout-top').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      localStorage.removeItem(STORAGE_KEYS.session);
      window.location.href = 'index.html';
    });
  });
}

function wireNavigation() {
  const navTargets = {
    'Rekomendasi Kuliner': 'dashboard.html#recommendations',
    'Peta Lokasi Wisata': 'dashboard.html#culinary-map',
    'Tentang Kami': 'dashboard.html#about',
  };

  document.querySelectorAll('.sidebar-nav .nav-item').forEach((link) => {
    const label = link.textContent.trim();
    if (navTargets[label]) link.setAttribute('href', navTargets[label]);
  });

  document.querySelectorAll('.page-item').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showToast('Semua data masih tampil dalam satu halaman.');
    });
  });
}

function normalizeCategory(category) {
  return category.toLowerCase().replace(/\s+/g, '-');
}

function categoryIcon(category) {
  return `<span class="td-cat-icon td-cat-icon--${normalizeCategory(category)}">${category.charAt(0)}</span>`;
}

function readTableData() {
  const rows = Array.from(document.querySelectorAll('.data-table tbody tr'));
  return rows.map((row) => {
    const cells = row.querySelectorAll('td');
    return {
      name: cells[1]?.innerText.trim() || '',
      category: cells[2]?.innerText.trim() || '',
      ingredient: cells[3]?.innerText.trim() || '',
      origin: cells[4]?.innerText.trim() || '',
      price: cells[5]?.innerText.trim() || '',
      status: cells[6]?.innerText.trim() || 'Aktif',
    };
  }).filter((item) => item.name);
}

function getKulinerData() {
  const saved = localStorage.getItem(STORAGE_KEYS.data);
  if (saved) return JSON.parse(saved);
  const initial = readTableData();
  localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(initial));
  return initial;
}

function saveKulinerData(items) {
  localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(items));
}

function renderDataMaster(session) {
  const tableBody = document.querySelector('.data-table tbody');
  const form = document.querySelector('#kulinerForm');
  if (!tableBody || !form) return;

  const isAdmin = session?.role === 'admin';
  const items = getKulinerData();
  tableBody.innerHTML = items.map((item, index) => {
    const statusClass = item.status.toLowerCase() === 'aktif' ? 'status-aktif' : 'status-nonaktif';
    const detail = DETAIL_LINKS[item.name] || `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${item.name} Cirebon`)}`;
    const adminActions = isAdmin
      ? `<button type="button" class="btn-edit" data-action="edit" data-index="${index}">Edit</button>
         <button type="button" class="btn-hapus" data-action="delete" data-index="${index}">Hapus</button>`
      : '<span class="role-note">Mode baca</span>';

    return `<tr>
      <td class="td-no">${index + 1}</td>
      <td class="td-name">${categoryIcon(item.category)}<span>${item.name}</span></td>
      <td><span class="badge badge-${normalizeCategory(item.category)}">${item.category}</span></td>
      <td>${item.ingredient}</td>
      <td>${item.origin}</td>
      <td class="td-price">${item.price}</td>
      <td><span class="status ${statusClass}">${item.status}</span></td>
      <td class="td-aksi">
        <a href="${detail}" class="btn-detail" ${DETAIL_LINKS[item.name] ? '' : 'target="_blank" rel="noopener"'}>Detail</a>
        <a href="https://www.openstreetmap.org/search?query=${encodeURIComponent(`${item.name} ${item.origin}`)}" target="_blank" rel="noopener" class="btn-route">Rute</a>
        ${adminActions}
      </td>
    </tr>`;
  }).join('');

  document.querySelector('.table-subtitle strong').textContent = items.length;
  document.querySelector('.table-info').textContent = `Menampilkan 1 - ${items.length} dari ${items.length} data`;
  document.querySelector('[data-action="create"]')?.classList.toggle('is-hidden', !isAdmin);
}

function openModal(item = null, index = '') {
  const modal = document.querySelector('#kulinerModal');
  if (!modal) return;
  document.querySelector('#kulinerModalTitle').textContent = item ? 'Edit Data Kuliner' : 'Tambah Data Kuliner';
  document.querySelector('#kulinerIndex').value = index;
  document.querySelector('#kulinerName').value = item?.name || '';
  document.querySelector('#kulinerCategory').value = item?.category || 'Berkuah';
  document.querySelector('#kulinerIngredient').value = item?.ingredient || '';
  document.querySelector('#kulinerOrigin').value = item?.origin || 'Kota Cirebon';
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

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    const items = getKulinerData();

    if (action === 'create') openModal();
    if (action === 'close-modal') closeModal();
    if (action === 'edit') openModal(items[Number(target.dataset.index)], target.dataset.index);
    if (action === 'delete') {
      const index = Number(target.dataset.index);
      const removed = items.splice(index, 1)[0];
      saveKulinerData(items);
      renderDataMaster(session);
      showToast(`${removed.name} berhasil dihapus.`, 'danger');
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const items = getKulinerData();
    const index = document.querySelector('#kulinerIndex').value;
    const item = {
      name: document.querySelector('#kulinerName').value.trim(),
      category: document.querySelector('#kulinerCategory').value,
      ingredient: document.querySelector('#kulinerIngredient').value.trim(),
      origin: document.querySelector('#kulinerOrigin').value.trim(),
      price: document.querySelector('#kulinerPrice').value.trim(),
      status: document.querySelector('#kulinerStatus').value,
    };

    if (index === '') {
      items.unshift(item);
      showToast(`${item.name} berhasil ditambahkan.`);
    } else {
      items[Number(index)] = item;
      showToast(`${item.name} berhasil diperbarui.`);
    }

    saveKulinerData(items);
    closeModal();
    renderDataMaster(session);
  });
}

function initLeafletMap() {
  const mapNode = document.querySelector('#culinary-map');
  if (!mapNode || typeof L === 'undefined') return;

  const map = L.map(mapNode, { scrollWheelZoom: false }).setView([-6.72, 108.56], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);

  MAP_LOCATIONS.forEach((location) => {
    L.marker([location.lat, location.lng])
      .addTo(map)
      .bindPopup(`<strong>${location.name}</strong><br>${location.food}<br><a href="https://www.openstreetmap.org/directions?to=${location.lat}%2C${location.lng}" target="_blank" rel="noopener">Buka rute</a>`);
  });

  const list = document.querySelector('#mapLocationList');
  if (list) {
    list.innerHTML = MAP_LOCATIONS.map((location, index) => (
      `<a href="https://www.openstreetmap.org/directions?to=${location.lat}%2C${location.lng}" target="_blank" rel="noopener">
        <span>${index + 1}</span>
        <strong>${location.name}</strong>
      </a>`
    )).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  handleLogin();
  const session = guardAppPage();
  if (session) {
    wireLogout();
    wireNavigation();
    renderDataMaster(session);
    wireDataMaster(session);
    initLeafletMap();
  }
});
