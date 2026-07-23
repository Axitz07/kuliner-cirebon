# Panduan Lengkap Rasa Nusantara - Katalog Kuliner Cirebon

## 📋 Daftar Isi

1. [Pengenalan](#pengenalan)
2. [Fitur Utama](#fitur-utama)
3. [Arsitektur Sistem](#arsitektur-sistem)
4. [Panduan Pengguna](#panduan-pengguna)
5. [Panduan Pengembangan](#panduan-pengembangan)
6. [Struktur Data](#struktur-data)
7. [Teknologi yang Digunakan](#teknologi-yang-digunakan)

## 🎯 Pengenalan

**Rasa Nusantara** adalah aplikasi web berbasis client-side yang menampilkan katalog kuliner khas Cirebon. Aplikasi ini dirancang untuk memudahkan pengguna dalam menjelajahi dan mengelola informasi kuliner tradisional Cirebon.

### Tujuan Aplikasi
- Melestarikan informasi kuliner tradisional Cirebon
- Memudahkan pencarian dan eksplorasi makanan khas
- Menyediakan informasi lengkap tentang sejarah, bahan, dan lokasi kuliner
- Memberikan akses berbasis peran untuk pengelolaan data

### Target Pengguna
1. **Penjelajah Kuliner** (User) - Melihat dan mencari informasi kuliner
2. **Kurator Budaya** (Admin) - Mengelola data kuliner secara penuh (CRUD)

## ✨ Fitur Utama

### 1. Autentikasi & Otorisasi
- **Login berbasis peran** dengan 2 tipe pengguna
- **Session management** menggunakan localStorage
- **Role-based access control** untuk pembatasan fitur

**Kredensial Default:**
```
Admin:
- Username: admin
- Password: admin123
- Role: Kurator Budaya

User:
- Username: user
- Password: user123
- Role: Penjelajah Kuliner
```

### 2. Dashboard Interaktif
- **Statistik Real-time**: Menampilkan total makanan, kategori, dan rating
- **Katalog Grid**: Tampilan card-based untuk browsing kuliner
- **Peta Interaktif**: Visualisasi lokasi kuliner menggunakan Leaflet/OpenStreetMap
- **Pencarian & Filter**: Filter berdasarkan nama, kategori, asal, dan deskripsi
- **Rekomendasi**: Menampilkan kuliner unggulan

### 3. Manajemen Data (Admin)
- **CRUD Lengkap**: Create, Read, Update, Delete data kuliner
- **Modal Form**: Interface intuitif untuk input data
- **Validasi Real-time**: Validasi form sebelum submit
- **Toast Notifications**: Feedback visual untuk setiap aksi
- **Role-based UI**: Tombol edit/delete hanya tampil untuk admin

### 4. Detail Kuliner
- **Informasi Lengkap**: Nama, kategori, harga, asal, badge
- **Sejarah**: Latar belakang historis kuliner
- **Bahan-bahan**: Daftar lengkap ingredien
- **Cara Penyajian**: Panduan menyajikan hidangan
- **Keunikan**: Poin-poin yang membedakan dari kuliner lain
- **Lokasi**: Daftar tempat makan dengan koordinat peta
- **Catatan Budaya**: Konteks sosial dan budaya

### 5. Peta Lokasi
- **Marker Interaktif**: Setiap kuliner memiliki marker di peta
- **Popup Info**: Klik marker untuk melihat info singkat
- **Navigasi**: Link ke Google Maps untuk routing
- **Focus View**: Tombol untuk langsung zoom ke lokasi spesifik

## 🏗️ Arsitektur Sistem

### Diagram Alur Aplikasi

```
┌─────────────┐
│ index.html  │ ──── Login Form
│  (Login)    │
└──────┬──────┘
       │ Validasi Kredensial
       │ setSession(localStorage)
       ↓
┌─────────────────┐
│ dashboard.html  │ ──── Dashboard Utama
│   (Dashboard)   │
└────────┬────────┘
         │
         ├──→ Catalog Grid (loadCulinaryData)
         ├──→ Map View (initLeafletMap)
         ├──→ Search & Filter
         └──→ Statistics
         
┌──────────────────┐
│ data-master.html │ ──── Admin Panel
│  (Data Master)   │
└────────┬─────────┘
         │
         ├──→ Table View
         ├──→ CRUD Modal
         ├──→ Add/Edit/Delete
         └──→ saveKulinerData(localStorage)

┌─────────────┐
│ detail.html │ ──── Detail Page
│  (Detail)   │ ──── ?id=slug
└─────────────┘
```

### Pola Arsitektur

#### 1. Client-Side State Management
```
JSON File → fetch() → localStorage → In-Memory Cache → DOM Rendering
```

#### 2. Data Flow
```
1. Initial Load:
   culinary.json → localStorage (rasa_nusantara_kuliner) → culinaryCache

2. Subsequent Loads:
   culinaryCache (jika ada) → Render
   └─ Jika tidak ada → localStorage → Render
      └─ Jika tidak ada → fetch JSON → Render

3. Mutations (Admin):
   Form Input → itemFromForm() → culinaryCache.unshift/splice
   └─→ saveKulinerData() → localStorage
       └─→ Re-render UI
```

#### 3. Authentication Flow
```
Login Form Submit
  ↓
detectUserByCredentials(username, password)
  ↓
Validasi terhadap RASA_USERS
  ↓
setSession({name, role, label})
  ↓
localStorage.setItem('rasa_nusantara_session', JSON)
  ↓
Redirect ke dashboard.html
```

#### 4. Page Guard Flow
```
DOMContentLoaded
  ↓
guardAppPage()
  ↓
Cek localStorage session
  ├─ Tidak ada → Redirect ke index.html
  └─ Ada → Return session object
        ↓
     restrictUserNavigation()
        ├─ Admin → Full access
        └─ User → Hide admin-only links
```

## 👤 Panduan Pengguna

### Untuk Penjelajah Kuliner (User)

#### 1. Login
1. Buka `index.html`
2. Masukkan kredensial user
3. Klik "Masuk"

#### 2. Menjelajahi Kuliner
1. Di dashboard, lihat katalog kuliner dalam bentuk card
2. Gunakan search bar untuk mencari berdasarkan nama/deskripsi
3. Filter berdasarkan kategori (Berkuah, Nasi, Jajanan)
4. Klik card untuk melihat detail lengkap

#### 3. Menggunakan Peta
1. Scroll ke bagian "Lokasi Kuliner"
2. Klik marker untuk melihat info kuliner
3. Klik "Lihat di Peta" untuk navigasi

#### 4. Logout
1. Klik menu user di topbar
2. Pilih "Keluar"

### Untuk Kurator Budaya (Admin)

#### 1. Menambah Kuliner Baru
1. Buka menu "Data Master"
2. Klik tombol "Tambah Kuliner"
3. Isi form:
   - Nama Kuliner
   - Kategori (Berkuah/Nasi/Jajanan)
   - Bahan Utama
   - Harga
   - Status (Aktif/Nonaktif)
   - Upload gambar
   - Badge
   - Tags (comma-separated)
   - Ringkasan
   - Sejarah
   - Poin Keunggulan
   - Bahan-bahan
   - Cara Penyajian
   - Keunikan
   - Lokasi (JSON format)
   - Catatan Budaya
4. Klik "Simpan"

#### 2. Mengedit Kuliner
1. Di halaman Data Master, klik tombol "Edit" pada baris kuliner
2. Modal akan terbuka dengan data yang sudah terisi
3. Ubah data yang diperlukan
4. Klik "Simpan"

#### 3. Menghapus Kuliner
1. Klik tombol "Hapus" pada baris kuliner
2. Konfirmasi penghapusan
3. Data akan terhapus permanen dari localStorage

#### 4. Tips Pengelolaan Data
- **Slug** dibuat otomatis dari nama kuliner (lowercase, spasi jadi dash)
- **Image path** harus relatif dari root: `assets/images/nama-file.jpg`
- **Locations** harus format JSON: `[{"name":"Nama Tempat","lat":-6.7357,"lng":108.5528}]`
- **Arrays** (tags, highlights, ingredients, uniques) dipisah koma

## 💻 Panduan Pengembangan

### Struktur File

```
rasa-nusantara-demo/
├── index.html                 # Halaman login
├── dashboard.html             # Dashboard utama
├── data-master.html          # Panel admin CRUD
├── detail.html               # Detail dinamis (?id=slug)
├── assets/
│   ├── css/
│   │   ├── style.css         # Login page styles
│   │   └── dashboard.css     # App styles (sidebar, topbar, cards, modal)
│   ├── js/
│   │   └── app.js            # Semua logika aplikasi (582 baris)
│   └── images/               # Gambar kuliner
├── data/
│   └── culinary.json         # Data source (6 items)
└── pages/
    └── details/              # Static detail pages (deprecated)
```

### Fungsi-Fungsi Penting di app.js

#### Autentikasi
```javascript
detectUserByCredentials(username, password)  // Validasi kredensial
setSession(userObj)                         // Simpan session ke localStorage
getSession()                                // Ambil session dari localStorage
clearSession()                              // Hapus session
handleLogin(event)                          // Handler form login
handleLogout()                              // Handler logout
```

#### Page Guards
```javascript
guardAppPage()                              // Validasi session, redirect jika tidak ada
guardAdminPage()                            // Validasi role admin
restrictUserNavigation()                    // Hide admin-only links untuk user
```

#### Data Management
```javascript
loadCulinaryData()                          // Load data (cache → localStorage → fetch)
saveKulinerData(data)                       // Save ke localStorage + cache
isValidCulinaryData(data)                   // Validasi struktur data
```

#### Rendering
```javascript
renderSharedChrome(session)                 // Render sidebar & topbar
renderDashboardCatalog()                    // Render catalog grid di dashboard
renderDataMaster()                          // Render table di data-master
renderDynamicDetail()                       // Render detail page
renderCatalogCard(item)                     // Render single product card
categoryIcon(category)                      // Generate category badge
```

#### CRUD Operations
```javascript
itemFromForm()                              // Extract data dari form modal
openModal(item, index)                      // Buka modal (add/edit)
closeModal()                                // Tutup modal
saveItem()                                  // Simpan item baru/edit
deleteItem(index)                           // Hapus item
```

#### Map Integration
```javascript
initLeafletMap()                            // Initialize Leaflet map
focusMapLocation(slug)                      // Zoom ke marker spesifik
```

#### Utilities
```javascript
showToast(message, type)                    // Tampilkan toast notification
rootPath()                                  // Get root path (untuk nested pages)
assetPath(path)                             // Resolve asset path
detailUrl(slug)                             // Generate detail URL
normalizeCategory(category)                 // Normalize untuk CSS class
generateSlug(text)                          // Generate URL-friendly slug
```

### Path Resolution untuk Nested Pages

Karena `detail.html` dapat di-copy ke subfolder (`pages/details/`), gunakan helper functions:

```javascript
// Deteksi apakah di nested directory
function isDetailPage() {
  return window.location.pathname.includes('/pages/details/');
}

// Root path dengan prefix jika nested
function rootPath() {
  return isDetailPage() ? '../../' : '';
}

// Asset path resolution
function assetPath(path) {
  return rootPath() + path;
}

// Detail URL resolution
function detailUrl(slug) {
  return isDetailPage() 
    ? `../../detail.html?id=${slug}` 
    : `detail.html?id=${slug}`;
}
```

### Menambah Halaman Baru

1. **Copy template dari halaman existing** (dashboard.html atau detail.html)

2. **Tambahkan data attributes untuk shared chrome**:
```html
<div data-shared-sidebar></div>
<div data-shared-topbar></div>
```

3. **Load data dan render**:
```javascript
document.addEventListener('DOMContentLoaded', async () => {
  const session = guardAppPage();  // Validasi session
  renderSharedChrome(session);     // Render sidebar/topbar
  
  const data = await loadCulinaryData();
  // Render konten halaman Anda
});
```

4. **Gunakan path helpers** jika halaman nested:
```javascript
const imgSrc = assetPath('assets/images/logo.png');
const detailLink = detailUrl('empal-gentong');
```

## 📊 Struktur Data

### Session Object
```javascript
{
  "name": "Admin",           // Nama user
  "role": "admin",           // "admin" atau "user"
  "label": "Kurator Budaya"  // Label tampilan
}
```

### Culinary Item Object
```javascript
{
  "slug": "empal-gentong",                    // URL-friendly identifier
  "name": "Empal Gentong",                    // Nama kuliner
  "category": "Berkuah",                      // Berkuah | Nasi | Jajanan
  "ingredient": "Daging Sapi",                // Bahan utama
  "origin": "Kota Cirebon",                   // Asal
  "price": "Rp 25.000",                       // Harga
  "status": "Aktif",                          // Aktif | Nonaktif
  "image": "assets/images/empal-gentong.jpeg", // Path gambar
  "badge": "Ikon Kota",                       // Badge label
  "tags": ["Berkuah", "Sapi"],                // Array tags
  "summary": "Sup jeroan sapi...",            // Ringkasan
  "history": "Berawal dari...",               // Sejarah lengkap
  "highlights": [                             // Poin keunggulan
    "Kuah gurih dengan santan kelapa",
    "Jeroan sapi segar"
  ],
  "ingredients": [                            // Bahan-bahan
    "500g jeroan sapi",
    "2 liter santan kelapa"
  ],
  "serving": "Disajikan panas...",            // Cara penyajian
  "uniques": [                                // Keunikan
    "Proses memasak menggunakan gentong",
    "Kuah bersantan khas Cirebon"
  ],
  "locations": [                              // Lokasi makan
    {
      "name": "Empal Gentong H. Apud",
      "lat": -6.7357,
      "lng": 108.5528
    }
  ],
  "cultureNotes": "Hidangan ini..."           // Catatan budaya
}
```

### LocalStorage Keys

| Key | Value | Deskripsi |
|-----|-------|-----------|
| `rasa_nusantara_session` | Session Object JSON | Data session user |
| `rasa_nusantara_kuliner` | Array of Culinary Items | Cache data kuliner |

## 🛠️ Teknologi yang Digunakan

### Frontend
- **HTML5**: Struktur semantik
- **CSS3**: Styling dengan custom properties (CSS variables)
- **Vanilla JavaScript**: Tanpa framework, ES6+

### Libraries & Dependencies
- **Leaflet 1.9.4**: Library peta interaktif
- **OpenStreetMap**: Tile provider untuk peta
- **Google Fonts**:
  - **Lora**: Font serif untuk heading
  - **Inter**: Font sans-serif untuk body text

### Storage
- **localStorage**: Client-side persistence
- **In-memory cache**: Runtime performance optimization

### Development Tools
- **Git**: Version control
- **Browser DevTools**: Debugging

## 🎨 Design System

### Color Palette
```css
:root {
  /* Primary Colors */
  --primary: #e74c3c;        /* Merah Cirebon */
  --primary-dark: #c0392b;   /* Merah gelap */
  --primary-light: #ff6b6b;  /* Merah muda */
  
  /* Secondary Colors */
  --secondary: #2c3e50;      /* Slate dark */
  --secondary-light: #34495e;/* Slate medium */
  
  /* Neutral Colors */
  --white: #ffffff;
  --light-bg: #f8f9fa;
  --border: #e0e0e0;
  --text-primary: #2c3e50;
  --text-secondary: #6c757d;
  
  /* Semantic Colors */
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
/* Headings - Lora (Serif) */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Lora', serif;
  font-weight: 600;
}

/* Body - Inter (Sans-serif) */
body, p, span, a, button, input, textarea, select {
  font-family: 'Inter', sans-serif;
}

/* Font Sizes */
--fs-xs: 0.75rem;   /* 12px */
--fs-sm: 0.875rem;  /* 14px */
--fs-base: 1rem;    /* 16px */
--fs-lg: 1.125rem;  /* 18px */
--fs-xl: 1.25rem;   /* 20px */
--fs-2xl: 1.5rem;   /* 24px */
--fs-3xl: 2rem;     /* 32px */
```

### Spacing System
```css
:root {
  --spacing-xs: 0.25rem;  /* 4px */
  --spacing-sm: 0.5rem;   /* 8px */
  --spacing-md: 1rem;     /* 16px */
  --spacing-lg: 1.5rem;   /* 24px */
  --spacing-xl: 2rem;     /* 32px */
  --spacing-2xl: 3rem;    /* 48px */
}
```

### Component Patterns

#### Product Card
```html
<div class="catalog-card">
  <div class="card-image">
    <img src="..." alt="...">
    <span class="card-badge">Ikon Kota</span>
  </div>
  <div class="card-body">
    <div class="card-category">
      <span class="category-icon berkuah">B</span>
      <span>Berkuah</span>
    </div>
    <h3 class="card-title">Empal Gentong</h3>
    <p class="card-summary">...</p>
    <div class="card-footer">
      <span class="card-price">Rp 25.000</span>
      <span class="card-origin">📍 Kota Cirebon</span>
    </div>
  </div>
</div>
```

#### Modal Form
```html
<div class="modal-overlay" id="modalOverlay">
  <div class="modal-dialog">
    <div class="modal-header">
      <h3>Tambah Kuliner</h3>
      <button class="modal-close">&times;</button>
    </div>
    <div class="modal-body">
      <form id="kulinerForm">
        <!-- Form fields -->
      </form>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary">Batal</button>
      <button class="btn btn-primary">Simpan</button>
    </div>
  </div>
</div>
```

#### Toast Notification
```html
<div class="toast toast-success">
  <span class="toast-icon">✓</span>
  <span class="toast-message">Data berhasil disimpan!</span>
</div>
```

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
/* Base: Mobile (< 768px) */

/* Tablet */
@media (min-width: 768px) { ... }

/* Desktop */
@media (min-width: 1024px) { ... }

/* Large Desktop */
@media (min-width: 1280px) { ... }
```

### Sidebar Behavior
- **Mobile**: Overlay sidebar dengan hamburger toggle
- **Desktop**: Fixed sidebar dengan 260px width

### Grid Layout
- **Mobile**: 1 kolom
- **Tablet**: 2 kolom
- **Desktop**: 3 kolom
- **Large Desktop**: 4 kolom

## 🔒 Security Notes

### ⚠️ Known Security Issues

> **PERHATIAN**: Aplikasi ini adalah demo/prototype. Tidak disarankan untuk production tanpa perbaikan security berikut:

1. **Hardcoded Credentials**
   - Password disimpan plain text di JavaScript
   - **Fix**: Implement backend authentication dengan password hashing

2. **XSS Vulnerability**
   - User input tidak di-sanitize
   - `innerHTML` digunakan untuk render data dari form
   - **Fix**: Gunakan `textContent` atau DOMPurify untuk sanitasi

3. **No Session Expiry**
   - Session tidak pernah expire
   - **Fix**: Implement token expiry dan refresh mechanism

4. **localStorage as Database**
   - Data bisa dimanipulasi via DevTools
   - Tidak ada data integrity check
   - **Fix**: Migrate ke backend API dengan proper database

5. **No CSRF Protection**
   - Tidak ada token untuk prevent CSRF
   - **Fix**: Implement CSRF tokens untuk state-changing operations

6. **No Rate Limiting**
   - Tidak ada protection dari brute force
   - **Fix**: Implement rate limiting di backend

### Rekomendasi Security untuk Production

1. **Authentication**
   ```
   - Backend API dengan JWT/session tokens
   - Password hashing (bcrypt, Argon2)
   - Session timeout
   - Refresh token mechanism
   ```

2. **Authorization**
   ```
   - Backend role validation
   - Permission-based access control
   - API endpoint protection
   ```

3. **Data Validation**
   ```
   - Server-side validation
   - Input sanitization
   - Output encoding
   - Content Security Policy (CSP)
   ```

4. **Database**
   ```
   - Migrate ke PostgreSQL/MySQL
   - Prepared statements
   - Data encryption at rest
   - Regular backups
   ```

## 🚀 Deployment

### Static Hosting (Current)

Karena aplikasi ini full client-side, dapat di-host di:
- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Firebase Hosting**
- **Cloudflare Pages**

### Steps untuk Deploy

1. **Build Assets** (jika ada build process)
2. **Upload ke hosting**:
   ```bash
   # Contoh: Deploy ke GitHub Pages
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```
3. **Configure hosting** untuk serve `index.html` sebagai root
4. **Set up custom domain** (optional)

### Environment Variables

Tidak ada environment variables karena aplikasi full client-side. Jika migrasi ke backend, tambahkan:

```env
# Backend API
API_URL=https://api.example.com
API_KEY=your_api_key

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=rasa_nusantara
DB_USER=postgres
DB_PASS=password

# Session
SESSION_SECRET=your_secret_key
SESSION_EXPIRY=3600

# Map
MAPBOX_TOKEN=your_mapbox_token
```

## 📈 Future Enhancements

### High Priority
1. ✅ **Backend API**: Migrate localStorage ke real database
2. ✅ **Authentication**: Implement proper auth dengan JWT
3. ✅ **Input Sanitization**: Fix XSS vulnerabilities
4. ✅ **Image Upload**: Implement actual file upload (saat ini path manual)
5. ✅ **Data Backup**: Automatic backup mechanism

### Medium Priority
6. 🔄 **Search Optimization**: Implement full-text search
7. 🔄 **Advanced Filtering**: Multiple filters, price range, rating
8. 🔄 **User Reviews**: Allow users to rate dan review kuliner
9. 🔄 **Favorites**: Save favorite items
10. 🔄 **Export Data**: Export kuliner list ke PDF/CSV

### Low Priority
11. 📋 **Multi-language**: Support Bahasa Indonesia dan English
12. 📋 **Dark Mode**: Toggle light/dark theme
13. 📋 **Analytics**: Track popular searches dan views
14. 📋 **Social Sharing**: Share kuliner ke social media
15. 📋 **Progressive Web App**: Offline support dengan Service Worker

## 🐛 Known Issues

1. **Race Condition**: `loadCulinaryData()` async tapi beberapa function mengasumsikan data sudah ready
2. **Duplicate Pages**: `pages/details/*.html` redundant dengan `detail.html?id=slug`
3. **No Error Boundaries**: DOM rendering error crash entire page
4. **Concurrent Edits**: Two tabs editing same data will overwrite
5. **Modal Z-index**: Modal bisa tertutup oleh element lain jika ada nested modals
6. **Map Performance**: Banyak markers bisa slow di mobile

## 📞 Support & Contribution

### Reporting Issues
Jika menemukan bug atau issue:
1. Cek apakah issue sudah dilaporkan
2. Buat issue baru dengan:
   - Deskripsi jelas
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots (jika relevan)
   - Browser dan OS info

### Contributing
1. Fork repository
2. Create feature branch: `git checkout -b feature/nama-fitur`
3. Commit changes: `git commit -m 'feat: deskripsi fitur'`
4. Push ke branch: `git push origin feature/nama-fitur`
5. Submit pull request

### Development Setup
```bash
# Clone repository
git clone https://github.com/username/rasa-nusantara-demo.git

# Masuk ke directory
cd rasa-nusantara-demo

# Buka dengan live server (VS Code extension atau http-server)
# Tidak ada dependencies untuk di-install

# Buka browser di http://localhost:5500 (atau port live server Anda)
```

## 📝 Changelog

### v1.0.0 (Current)
- ✅ Initial release
- ✅ Login dengan role-based access
- ✅ Dashboard dengan catalog grid
- ✅ Interactive map dengan Leaflet
- ✅ CRUD operations untuk admin
- ✅ Detail page dengan dynamic rendering
- ✅ Search dan filter functionality
- ✅ Toast notifications
- ✅ Responsive design (mobile-first)

## 📄 License

MIT License - Silakan digunakan untuk keperluan edukasi dan development.

---

**Dibuat dengan ❤️ untuk melestarikan kuliner Cirebon**
