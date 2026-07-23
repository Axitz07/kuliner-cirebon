# Ringkasan Fitur - Rasa Nusantara

Dokumen ini merangkum semua fitur yang diimplementasikan dalam website Rasa Nusantara - Katalog Kuliner Cirebon.

---

## 🎯 Fitur Utama

### 1. Autentikasi & Manajemen Session

#### Login System
- **Halaman:** [`index.html`](../index.html)
- **Fungsi Kode:** `handleLogin()` di [`app.js:194`](../assets/js/app.js:194)
- **Storage:** localStorage key `rasa_nusantara_session`

**Cara Kerja:**
```javascript
// Validasi kredensial terhadap RASA_USERS
detectUserByCredentials(username, password)
  ↓
setSession({ name, role, label })
  ↓
localStorage.setItem('rasa_nusantara_session', JSON)
  ↓
redirect ke dashboard.html
```

**Kredensial:**
| Role | Username | Password | Access Level |
|------|----------|----------|--------------|
| Admin | `admin` | `admin123` | Full CRUD + View |
| User | `user` | `user123` | View Only |

#### Page Guard
- **Fungsi:** `guardAppPage()` di [`app.js:215`](../assets/js/app.js:215)
- **Behavior:** Cek session di setiap page load → redirect ke login jika tidak ada
- **Role Restriction:** `restrictUserNavigation()` menghapus link admin untuk user

---

### 2. Dashboard Katalog

#### Layout
- **Halaman:** [`dashboard.html`](../dashboard.html)
- **Komponen:**
  - Sidebar navigasi (collapsible di mobile)
  - Topbar dengan user info & logout
  - Stats cards (Total kuliner, Kategori, Rating)
  - Search & filter bar
  - Catalog grid (responsive)
  - Peta interaktif
  - Section rekomendasi

#### Catalog Grid
- **Fungsi Render:** `renderDashboardCatalog()` di [`app.js`](../assets/js/app.js)
- **Card Component:** `renderCatalogCard(item)` di [`app.js:267`](../assets/js/app.js:267)

**Informasi per Card:**
- Foto kuliner
- Badge (Ikon Kota, Favorit, Hangat, dll)
- Nama kuliner
- Kategori (dengan icon warna)
- Summary singkat
- Tags
- Asal daerah
- Action buttons: "Lihat peta" & "Lihat detail"

**Responsive Grid:**
- Mobile (< 768px): 1 kolom
- Tablet (768-1024px): 2 kolom
- Desktop (> 1024px): 3-4 kolom

#### Search & Filter
- **Real-time search** berdasarkan nama, deskripsi, tags, asal
- **Filter kategori:** Berkuah, Nasi, Jajanan
- **Counter dinamis:** "Menampilkan X dari Y kuliner"

**Implementasi:**
```javascript
// Search input keyup → filter array
data.filter(item => 
  item.name.toLowerCase().includes(query) ||
  item.summary.toLowerCase().includes(query) ||
  item.origin.toLowerCase().includes(query)
)

// Category filter
data.filter(item => item.category === selectedCategory)
```

---

### 3. Peta Interaktif

#### Teknologi
- **Library:** Leaflet.js 1.9.4
- **Tiles:** OpenStreetMap
- **Fungsi Init:** `initLeafletMap()` di [`app.js`](../assets/js/app.js)

#### Fitur Peta
1. **Markers per Kuliner**
   - Setiap item memiliki marker di lokasi warung
   - Icon custom dengan warna kategori
   - Koordinat dari field `locations` di JSON

2. **Interactive Popup**
   - Klik marker → popup dengan info:
     - Nama kuliner
     - Kategori
     - Button "Lihat Detail" → navigate ke detail page

3. **Focus Location**
   - **Fungsi:** `focusMapLocation(slug)` di [`app.js`](../assets/js/app.js)
   - **Trigger:** Button "Lihat peta" di catalog card
   - **Behavior:** Zoom dan center peta ke marker spesifik

4. **External Navigation**
   - Button "Buka rute" di popup → Google Maps
   - URL format: `https://www.google.com/maps/search/?api=1&query=lat,lng`

**Data Structure:**
```json
{
  "locations": [
    {
      "name": "Empal Gentong H. Apud",
      "lat": -6.7357,
      "lng": 108.5528
    }
  ]
}
```

---

### 4. Halaman Detail

#### Dynamic Rendering
- **Halaman:** [`detail.html`](../detail.html)
- **URL Pattern:** `detail.html?id=slug`
- **Fungsi:** `renderDynamicDetail()` di [`app.js`](../assets/js/app.js)
- **Fallback:** Static pages di [`pages/details/`](../pages/details/) (legacy)

#### Sections
1. **Hero Section**
   - Foto besar kuliner
   - Nama & badge
   - Meta info: kategori, asal, harga, bahan utama

2. **Ringkasan**
   - Summary singkat untuk quick preview

3. **Sejarah**
   - Latar belakang historis kuliner
   - Background color berbeda untuk emphasis

4. **Ciri Khas**
   - Bullet points keunggulan
   - Icon checkmark per item

5. **Bahan Utama**
   - List ingredients lengkap
   - Format list dengan styling

6. **Cara Penyajian**
   - Panduan step-by-step (prose format)

7. **Keunikan**
   - Bullet points yang membedakan dari kuliner lain
   - Star icon per item

8. **Lokasi Warung**
   - Cards per lokasi
   - Nama tempat
   - Button "Lihat di Peta" → Google Maps
   - Button "Fokus peta" → zoom di peta website

9. **Catatan Budaya**
   - Konteks sosial dan tradisi
   - Background accent untuk highlight

**Data Mapping:**
```javascript
{
  slug: "empal-gentong",
  name: "Empal Gentong",
  history: "...",
  highlights: ["...", "..."],
  ingredients: ["...", "..."],
  serving: "...",
  uniques: ["...", "..."],
  locations: [{name, lat, lng}],
  cultureNotes: "..."
}
```

---

### 5. Data Master (Admin Panel)

#### Access Control
- **Halaman:** [`data-master.html`](../data-master.html)
- **Guard:** `guardAdminPage()` → redirect jika bukan admin
- **UI Toggle:** Link "Data Master" hanya tampil untuk admin via `restrictUserNavigation()`

#### Table View
- **Fungsi:** `renderDataMaster()` di [`app.js`](../assets/js/app.js)

**Kolom:**
| No | Gambar | Nama | Kategori | Bahan | Asal | Lokasi | Harga | Status | Aksi |
|----|--------|------|----------|-------|------|--------|-------|--------|------|

**Action Buttons per Row:**
- **Detail** (biru) → Navigate ke detail page
- **Rute** (hijau) → Google Maps lokasi
- **Edit** (kuning) → Open modal dengan data pre-filled
- **Hapus** (merah) → Confirm & delete item

#### CRUD Operations

##### Create (Tambah)
1. Klik "Tambah Kuliner" button
2. Modal form terbuka (empty fields)
3. Isi form
4. Klik "Simpan"
5. Validasi → `itemFromForm()` extract data
6. `culinaryCache.unshift(newItem)` (prepend)
7. `saveKulinerData()` → localStorage
8. Re-render table
9. Toast success notification

**Form Fields:**
- Nama Kuliner (text) → auto-generate slug
- Kategori (select: Berkuah, Nasi, Jajanan)
- Bahan Utama (text)
- Asal (text)
- Lokasi (text, format: "Nama, lat, lng")
- Harga (text, format: "Rp X.XXX")
- Status (select: Aktif, Nonaktif)
- Image path (text, format: "assets/images/nama.jpg")
- Badge (text)
- Tags (text, comma-separated)
- Ringkasan (textarea)
- Sejarah (textarea)
- Poin Keunggulan (textarea, comma-separated)
- Bahan-bahan (textarea, comma-separated)
- Cara Penyajian (textarea)
- Keunikan (textarea, comma-separated)
- Catatan Budaya (textarea)

##### Read (View)
- Auto-load di page load
- Data dari `loadCulinaryData()` → render table

##### Update (Edit)
1. Klik "Edit" button di row
2. Modal terbuka dengan data pre-filled
3. Ubah field yang perlu
4. Klik "Simpan"
5. `itemFromForm()` extract updated data
6. `culinaryCache[index] = updatedItem`
7. `saveKulinerData()` → localStorage
8. Re-render table
9. Toast success notification

##### Delete (Hapus)
1. Klik "Hapus" button di row
2. Browser confirm dialog
3. Jika confirm:
   - `culinaryCache.splice(index, 1)`
   - `saveKulinerData()` → localStorage
   - Re-render table
   - Toast danger notification
4. Jika cancel: do nothing

**Helper Functions:**
- `openModal(item, index)` — Buka modal add/edit
- `closeModal()` — Tutup modal
- `itemFromForm()` — Extract & struktur data dari form
- `saveItem()` — Handle save logic (create or update)
- `deleteItem(index)` — Handle delete dengan confirm

---

### 6. Data Management Layer

#### Data Source
- **File:** [`data/culinary.json`](../data/culinary.json)
- **Format:** JSON array dengan 6 items
- **Fields:** slug, name, category, ingredient, origin, price, status, image, badge, tags, summary, history, highlights, ingredients, serving, uniques, locations, cultureNotes

#### Loading Strategy
```javascript
async function loadCulinaryData() {
  // 1. Check in-memory cache
  if (culinaryCache) return culinaryCache;

  // 2. Check localStorage
  const saved = localStorage.getItem('rasa_nusantara_kuliner');
  if (saved) {
    const parsed = JSON.parse(saved);
    if (isValidCulinaryData(parsed)) {
      culinaryCache = parsed;
      return culinaryCache;
    }
  }

  // 3. Fetch from JSON
  const response = await fetch('data/culinary.json');
  culinaryCache = await response.json();
  
  // 4. Validate & save to localStorage
  if (isValidCulinaryData(culinaryCache)) {
    localStorage.setItem('rasa_nusantara_kuliner', JSON.stringify(culinaryCache));
  }

  return culinaryCache;
}
```

**Validation:**
```javascript
function isValidCulinaryData(items) {
  return Array.isArray(items) && items.every(item => 
    item.slug &&
    item.name &&
    item.image &&
    Array.isArray(item.tags) &&
    Array.isArray(item.locations)
  );
}
```

#### Saving Strategy
```javascript
function saveKulinerData(items) {
  culinaryCache = items;  // Update in-memory cache
  localStorage.setItem('rasa_nusantara_kuliner', JSON.stringify(items));
}
```

**localStorage Keys:**
- `rasa_nusantara_session` → Session object
- `rasa_nusantara_kuliner` → Culinary data array

---

### 7. Shared Chrome (Sidebar & Topbar)

#### Rendering
- **Fungsi:** `renderSharedChrome(session)` di [`app.js:125`](../assets/js/app.js:125)
- **Target:** `<div data-shared-sidebar>` dan `<div data-shared-topbar>`
- **Trigger:** Di setiap page load setelah `guardAppPage()`

#### Sidebar Content
```html
<!-- Logo & Brand -->
<div class="sidebar-header">
  <img src="assets/images/logo-boled-great.jpeg">
  <span class="sidebar-brand-name">Rasa Nusantara</span>
  <span class="sidebar-brand-sub">Katalog Kuliner Cirebon</span>
</div>

<!-- User Profile -->
<div class="sidebar-profile">
  <div class="avatar">A</div> <!-- First letter dari nama -->
  <span class="profile-name">Hallo, Admin</span>
  <span class="profile-role">Kurator Budaya</span>
</div>

<!-- Navigation -->
<nav>
  <a href="dashboard.html">🏠 Beranda</a>
  <a href="data-master.html" data-admin-only>📊 Data Master</a>
  <a href="dashboard.html#recommendations">⭐ Rekomendasi</a>
  <a href="dashboard.html#culinary-map">🗺️ Peta Lokasi</a>
  <a href="dashboard.html#about">ℹ️ Tentang Kami</a>
</nav>
```

#### Topbar Content
```html
<!-- Page Title -->
<h1 class="page-title">Dashboard</h1>

<!-- User Menu -->
<div class="topbar-user">
  <span class="topbar-user-name">Admin</span>
  <div class="topbar-user-avatar">A</div>
  <button class="topbar-logout">Keluar</button>
</div>

<!-- Mobile Hamburger -->
<label for="sidebar-toggle" class="hamburger-btn">☰</label>
```

#### Mobile Behavior
- **Breakpoint:** < 768px
- **Sidebar:** Collapsed by default, toggle dengan hamburger
- **Checkbox Hack:** `<input type="checkbox" id="sidebar-toggle">` untuk CSS-only toggle
- **Overlay:** Semi-transparent backdrop saat sidebar open

---

### 8. Toast Notifications

#### Implementation
- **Fungsi:** `showToast(message, tone = 'success')` di [`app.js:58`](../assets/js/app.js:58)
- **Tones:** `success`, `danger`, `warning`, `info`

**Behavior:**
```javascript
// 1. Create toast element
const toast = document.createElement('div');
toast.className = `toast toast--${tone}`;
toast.textContent = message;

// 2. Append & show
document.body.appendChild(toast);
setTimeout(() => toast.classList.add('is-visible'), 20);

// 3. Hide & remove
setTimeout(() => {
  toast.classList.remove('is-visible');
  setTimeout(() => toast.remove(), 220);
}, 2300);
```

**Timing:**
- Fade in: 20ms (smooth appearance)
- Display: 2300ms (read time)
- Fade out: 220ms (smooth removal)
- Total: ~2.5 seconds

**Use Cases:**
| Event | Message | Tone |
|-------|---------|------|
| Login berhasil | "Login berhasil!" | success |
| Login gagal | "Username atau password salah" | danger |
| Data ditambah | "Kuliner berhasil ditambahkan!" | success |
| Data diedit | "Kuliner berhasil diperbarui!" | success |
| Data dihapus | "Kuliner berhasil dihapus!" | danger |
| Load error | "Data kuliner gagal dimuat" | danger |

---

### 9. Path Resolution (Nested Pages)

#### Problem
File [`detail.html`](../detail.html) bisa di-copy ke subfolder [`pages/details/`](../pages/details/), sehingga path relatif harus disesuaikan.

#### Solution
Helper functions untuk dynamic path resolution:

```javascript
// Deteksi apakah di nested directory
function isDetailPage() {
  return window.location.pathname.includes('/pages/details/');
}

// Root path dengan prefix jika nested
function rootPath(path) {
  return isDetailPage() ? `../../${path}` : path;
}

// Asset path resolution
function assetPath(path) {
  return rootPath(path);
}

// Detail URL resolution
function detailUrl(slug) {
  return rootPath(`detail.html?id=${encodeURIComponent(slug)}`);
}

// Data path resolution
function dataPath() {
  return rootPath('data/culinary.json');
}
```

**Usage:**
```javascript
// Di halaman manapun
const imgSrc = assetPath('assets/images/logo.png');
// → "assets/images/logo.png" (root)
// → "../../assets/images/logo.png" (nested)

const link = detailUrl('empal-gentong');
// → "detail.html?id=empal-gentong" (root)
// → "../../detail.html?id=empal-gentong" (nested)
```

---

### 10. Category System

#### Categories
- **Berkuah** (Biru, `#3498db`) → Sup, kuah santan
- **Nasi** (Hijau, `#27ae60`) → Nasi dengan lauk
- **Jajanan** (Kuning, `#f39c12`) → Snack, street food

#### Icon Badge
```javascript
function categoryIcon(category) {
  return `<span class="td-cat-icon td-cat-icon--${normalizeCategory(category)}">
    ${category.charAt(0)}
  </span>`;
}

function normalizeCategory(category) {
  return category.toLowerCase().replace(/\s+/g, '-');
}
```

**Output:**
- Berkuah → `<span class="td-cat-icon td-cat-icon--berkuah">B</span>`
- Nasi → `<span class="td-cat-icon td-cat-icon--nasi">N</span>`
- Jajanan → `<span class="td-cat-icon td-cat-icon--jajanan">J</span>`

**CSS:**
```css
.td-cat-icon--berkuah { background: #3498db; }
.td-cat-icon--nasi { background: #27ae60; }
.td-cat-icon--jajanan { background: #f39c12; }
```

---

### 11. Responsive Design

#### Breakpoints
```css
/* Mobile First */
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1280px) { /* Large Desktop */ }
```

#### Components Behavior

| Component | Mobile (< 768px) | Tablet (768-1024px) | Desktop (> 1024px) |
|-----------|------------------|---------------------|---------------------|
| Sidebar | Overlay, toggle | Overlay, toggle | Fixed, 260px |
| Grid | 1 kolom | 2 kolom | 3-4 kolom |
| Stats Cards | Stack vertical | 2 kolom | 3 kolom horizontal |
| Map | Full width, 300px height | Full width, 400px | Full width, 500px |
| Modal | Full screen | 80% width | Max 600px centered |
| Table | Horizontal scroll | Normal | Normal |

---

### 12. Stats Dashboard

#### Display
- **Position:** Top of dashboard, setelah topbar
- **Layout:** Horizontal row dengan 3 cards

**Stats:**
1. **Total Kuliner**
   - Count: `culinaryCache.length`
   - Icon: 🍲
   - Color: Primary red

2. **Total Kategori**
   - Count: `new Set(culinaryCache.map(item => item.category)).size`
   - Icon: 📂
   - Color: Blue

3. **Rating Rata-rata**
   - Static: "4.8 / 5.0" (placeholder, bisa dinamis jika ada rating field)
   - Icon: ⭐
   - Color: Orange

**Card Structure:**
```html
<div class="stats-card">
  <div class="stats-icon">🍲</div>
  <div class="stats-body">
    <span class="stats-value">6</span>
    <span class="stats-label">Total Kuliner</span>
  </div>
</div>
```

---

## 🎨 Design System

### Colors
```css
:root {
  --primary: #e74c3c;        /* Merah Cirebon */
  --primary-dark: #c0392b;
  --secondary: #2c3e50;      /* Slate dark */
  --success: #27ae60;
  --danger: #e74c3c;
  --warning: #f39c12;
  --info: #3498db;
  
  /* Category Colors */
  --category-berkuah: #3498db;
  --category-nasi: #27ae60;
  --category-jajanan: #f39c12;
}
```

### Typography
```css
/* Headings */
font-family: 'Lora', serif;
font-weight: 600;

/* Body */
font-family: 'Inter', sans-serif;
font-weight: 400;
```

### Spacing
```css
--spacing-xs: 0.25rem;  /* 4px */
--spacing-sm: 0.5rem;   /* 8px */
--spacing-md: 1rem;     /* 16px */
--spacing-lg: 1.5rem;   /* 24px */
--spacing-xl: 2rem;     /* 32px */
```

### Shadows
```css
/* Card */
box-shadow: 0 2px 8px rgba(0,0,0,0.1);

/* Card hover */
box-shadow: 0 4px 16px rgba(0,0,0,0.15);

/* Modal */
box-shadow: 0 8px 32px rgba(0,0,0,0.2);
```

---

## 📊 Data Structure

### Culinary Item
```typescript
interface CulinaryItem {
  slug: string;              // URL-friendly ID
  name: string;              // Display name
  category: string;          // "Berkuah" | "Nasi" | "Jajanan"
  ingredient: string;        // Main ingredient
  origin: string;            // Area origin
  price: string;             // Format: "Rp X.XXX"
  status: string;            // "Aktif" | "Nonaktif"
  image: string;             // Path: "assets/images/*.jpg"
  badge: string;             // Badge label
  tags: string[];            // Array of tags
  summary: string;           // Short description
  history: string;           // Historical background
  highlights: string[];      // Key features
  ingredients: string[];     // List of ingredients
  serving: string;           // How to serve
  uniques: string[];         // Unique characteristics
  locations: Location[];     // Array of warung locations
  cultureNotes: string;      // Cultural context
}

interface Location {
  name: string;              // Warung name
  lat: number;               // Latitude
  lng: number;               // Longitude
}
```

### Session Object
```typescript
interface Session {
  name: string;              // User name
  role: "admin" | "user";    // Access level
  label: string;             // Display label
}
```

---

## 🔐 Security Considerations

### Known Issues
1. **Hardcoded Credentials** — Password plain text di JavaScript
2. **XSS Vulnerability** — `innerHTML` tanpa sanitasi
3. **No Session Expiry** — Session tidak pernah expire
4. **localStorage Tampering** — Data bisa dimanipulasi via DevTools
5. **No CSRF Protection** — Tidak ada token untuk state-changing operations
6. **No Rate Limiting** — Tidak ada protection dari brute force

### Production Recommendations
- Migrate ke backend API dengan JWT/session tokens
- Password hashing (bcrypt, Argon2)
- Input sanitization & output encoding
- Session timeout & refresh mechanism
- CSRF tokens untuk mutations
- Rate limiting di API endpoints
- Content Security Policy (CSP)
- Database migration (PostgreSQL/MySQL)

---

## 🚀 Performance Optimizations

### Implemented
1. **In-Memory Cache** — `culinaryCache` prevents repeated localStorage reads
2. **localStorage Caching** — Reduce fetch calls setelah initial load
3. **Path Helpers** — Dynamic resolution tanpa hardcoded paths
4. **Event Delegation** — Global click handler untuk `[data-focus-location]`
5. **Debounce Search** — (Bisa ditambahkan) 300ms debounce untuk search input

### Future Enhancements
1. **Image Lazy Loading** — `loading="lazy"` untuk below-the-fold images
2. **Code Splitting** — Separate auth, admin, dan map logic
3. **Service Worker** — Offline support dengan PWA
4. **CDN Assets** — Host images di CDN untuk faster load
5. **Minification** — Minify CSS/JS untuk production

---

## 📱 Browser Compatibility

### Tested
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Required Features
- ES6+ (arrow functions, destructuring, template literals, async/await)
- localStorage API
- Fetch API
- CSS Grid & Flexbox
- CSS Custom Properties

### Polyfills Needed (IE11)
- Promise
- Fetch
- Array.prototype.find
- Object.values

---

## 🎯 Metrics & Analytics

### Trackable Events (Future)
1. **User Actions**
   - Login success/fail
   - Search queries
   - Filter selections
   - Detail page views
   - Map interactions

2. **Admin Actions**
   - CRUD operations count
   - Most edited items
   - Session duration

3. **Performance**
   - Page load time
   - Data fetch duration
   - Toast notification frequency

### Implementation Suggestion
```javascript
// Google Analytics / Plausible / Umami
function trackEvent(category, action, label) {
  if (window.gtag) {
    gtag('event', action, {
      event_category: category,
      event_label: label
    });
  }
}

// Usage
trackEvent('Search', 'query', searchTerm);
trackEvent('Admin', 'create', itemName);
trackEvent('Map', 'focus', slug);
```

---

## 📖 Code Documentation

### File Organization
```
assets/js/app.js (582 lines)
  ├─ Constants (1-14)
  ├─ Utilities (15-79)
  ├─ Data Layer (80-115)
  ├─ Rendering (116-284)
  ├─ Auth (285-350)
  ├─ CRUD (351-480)
  ├─ Map (481-550)
  └─ Init (551-582)
```

### Naming Conventions
- **Functions:** camelCase (`loadCulinaryData`, `renderSharedChrome`)
- **Constants:** UPPER_SNAKE_CASE (`RASA_USERS`, `STORAGE_KEYS`)
- **DOM Elements:** camelCase IDs (`loginForm`, `kulinerForm`)
- **CSS Classes:** kebab-case (`.product-card`, `.sidebar-header`)
- **Data Attributes:** kebab-case (`data-shared-sidebar`, `data-focus-location`)

---

**Dokumen ini mencakup semua fitur yang diimplementasikan per commit terakhir.**

Untuk panduan lengkap, lihat:
- [PANDUAN-LENGKAP.md](PANDUAN-LENGKAP.md)
- [PENJELASAN-WEBSITE.md](PENJELASAN-WEBSITE.md)
- [PANDUAN-VIDEO.md](PANDUAN-VIDEO.md)
- [README.md](README.md)
