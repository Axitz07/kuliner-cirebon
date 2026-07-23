# Penjelasan Website Rasa Nusantara

## 🎯 Ringkasan Eksekutif

**Rasa Nusantara** adalah aplikasi web katalog kuliner khas Cirebon yang menampilkan 6 makanan tradisional dengan informasi lengkap, peta lokasi interaktif, dan sistem manajemen data berbasis peran.

### Tujuan Utama
Melestarikan dan mempromosikan kuliner tradisional Cirebon melalui platform digital yang mudah diakses dan interaktif.

### Target Audiens
1. **Wisatawan** - Mencari informasi kuliner Cirebon
2. **Food Blogger** - Riset kuliner lokal
3. **Pengelola Warung** - Promosi kuliner
4. **Kurator Budaya** - Dokumentasi dan pengelolaan data

---

## 📱 Apa itu Rasa Nusantara?

Rasa Nusantara adalah **katalog digital kuliner Cirebon** yang menyajikan:

### ✨ Fitur Utama

#### 1. **Katalog Kuliner Interaktif**
- Grid view dengan foto menarik setiap makanan
- Informasi ringkas: nama, kategori, harga, asal
- Badge untuk kuliner ikonik
- Kategori warna-warni (Berkuah, Nasi, Jajanan)

#### 2. **Peta Lokasi Real-Time**
- Integrasi OpenStreetMap
- Pin lokasi setiap warung/restoran
- Info popup saat klik marker
- Link navigasi ke Google Maps

#### 3. **Detail Komprehensif**
Setiap kuliner memiliki halaman detail dengan:
- **Sejarah**: Asal-usul dan cerita di balik makanan
- **Bahan-bahan**: Daftar lengkap ingredien
- **Cara Penyajian**: Panduan menyajikan
- **Keunikan**: Apa yang membedakan dari makanan lain
- **Lokasi**: Daftar tempat makan rekomendasi
- **Catatan Budaya**: Konteks sosial dan tradisi

#### 4. **Sistem Manajemen (Admin)**
- Tambah kuliner baru via form
- Edit data existing
- Hapus kuliner yang tidak relevan
- View table untuk manajemen mudah

#### 5. **Pencarian & Filter**
- Search by nama, deskripsi, atau asal
- Filter berdasarkan kategori
- Real-time filtering saat mengetik

---

## 👥 Siapa yang Bisa Menggunakan?

### 🌟 Penjelajah Kuliner (User)
**Akses:** Lihat dan jelajahi data

**Apa yang bisa dilakukan:**
- ✅ Browse katalog kuliner
- ✅ Lihat detail lengkap setiap makanan
- ✅ Gunakan peta untuk cari lokasi
- ✅ Filter berdasarkan kategori
- ✅ Search kuliner favorit

**Login:**
- Username: `user`
- Password: `user123`

### 👑 Kurator Budaya (Admin)
**Akses:** Full control atas data

**Apa yang bisa dilakukan:**
- ✅ Semua fitur User
- ✅ **Tambah** kuliner baru
- ✅ **Edit** informasi kuliner
- ✅ **Hapus** kuliner dari database
- ✅ Akses halaman Data Master

**Login:**
- Username: `admin`
- Password: `admin123`

---

## 🍲 Kuliner yang Ditampilkan

### 1. **Empal Gentong** 🥘
- **Kategori:** Berkuah
- **Bahan Utama:** Daging Sapi
- **Harga:** Rp 25.000
- **Keunikan:** Dimasak dalam gentong tanah liat
- **Status:** Ikon Kota Cirebon

### 2. **Nasi Jamblang** 🍚
- **Kategori:** Nasi
- **Bahan Utama:** Nasi, Aneka Lauk
- **Harga:** Rp 15.000
- **Keunikan:** Dibungkus daun jati
- **Status:** Ikon Kota Cirebon

### 3. **Tahu Gejrot** 🧈
- **Kategori:** Jajanan
- **Bahan Utama:** Tahu Pong
- **Harga:** Rp 5.000
- **Keunikan:** Kuah asam-manis-pedas
- **Status:** Jajanan Populer

### 4. **Docang** 🥙
- **Kategori:** Jajanan
- **Bahan Utama:** Lontong, Oncom
- **Harga:** Rp 10.000
- **Keunikan:** Kombinasi lontong dan oncom khas
- **Status:** Hidangan Tradisional

### 5. **Nasi Lengko** 🥗
- **Kategori:** Nasi
- **Bahan Utama:** Nasi, Tahu, Tempe, Timun
- **Harga:** Rp 12.000
- **Keunikan:** Bumbu kacang khas Cirebon
- **Status:** Kuliner Favorit

### 6. **Mie Koclok** 🍜
- **Kategori:** Berkuah
- **Bahan Utama:** Mie Pipih, Kikil
- **Harga:** Rp 20.000
- **Keunikan:** Mie pipih tebal dengan kuah kental
- **Status:** Ikon Kota Cirebon

---

## 🎨 Tampilan & User Experience

### Halaman Login
**Desain Split-Screen:**
- **Kiri:** Branding dengan ilustrasi kuliner dan tagline
- **Kanan:** Form login minimalis

**Fitur:**
- Input username & password
- Checkbox "Ingat saya"
- Button "Masuk" dengan warna brand

### Dashboard
**Layout:**
- **Sidebar Kiri:** Navigasi (Dashboard, Data Master, Lokasi, Tentang)
- **Topbar:** User info, logout button
- **Main Content:**
  - Stats cards (Total makanan, Kategori, Rating)
  - Search & filter bar
  - Catalog grid (responsive)
  - Peta interaktif
  - Section rekomendasi

**Responsive:**
- **Mobile:** Sidebar collapse jadi hamburger menu
- **Tablet:** 2 kolom grid
- **Desktop:** 3-4 kolom grid

### Halaman Data Master (Admin Only)
**Fitur:**
- Table view dengan kolom: Gambar, Nama, Kategori, Bahan, Harga, Status, Aksi
- Tombol "Tambah Kuliner"
- Action buttons: Edit (hijau), Delete (merah)
- Modal form untuk add/edit
- Pagination (jika data banyak)

**Modal Form:**
- Input semua field kuliner
- Upload/input path gambar
- Textarea untuk text panjang
- Array input (tags, highlights, ingredients)
- JSON input untuk locations
- Button Simpan/Batal

### Halaman Detail
**Sections:**
1. **Hero:** Gambar besar, nama, badge, kategori
2. **Ringkasan:** Summary singkat
3. **Sejarah:** Story lengkap dengan background color
4. **Keunggulan:** Highlight points dengan icon
5. **Bahan-bahan:** List ingredients
6. **Cara Penyajian:** Panduan step
7. **Keunikan:** Diferensiator
8. **Lokasi:** Cards lokasi dengan button "Lihat di Peta"
9. **Catatan Budaya:** Konteks tradisi

---

## 🗺️ Peta Interaktif

### Teknologi
- **Library:** Leaflet.js 1.9.4
- **Tiles:** OpenStreetMap
- **Icons:** Custom markers dengan warna kategori

### Fitur Peta
1. **Markers:** Setiap kuliner ada pin di lokasi warung
2. **Popup:** Klik marker → Info nama + kategori + button detail
3. **Zoom Control:** Zoom in/out dengan button atau scroll
4. **Pan:** Drag untuk geser peta
5. **Focus Button:** Di detail page, button untuk zoom ke marker spesifik

### Interaksi
```
User klik marker
  ↓
Popup muncul dengan info kuliner
  ↓
User klik "Lihat Detail"
  ↓
Navigate ke detail.html?id=slug
```

---

## 🔐 Sistem Autentikasi

### Flow Login
```
1. User buka index.html
2. Input username + password
3. Klik "Masuk"
4. System validasi credentials
5. Jika valid:
   - Simpan session ke localStorage
   - Redirect ke dashboard.html
6. Jika invalid:
   - Tampilkan error toast
   - Stay di login page
```

### Session Management
**Storage:** localStorage

**Data Tersimpan:**
```json
{
  "name": "Admin",
  "role": "admin",
  "label": "Kurator Budaya"
}
```

**Validasi:**
- Setiap page load → cek session di localStorage
- Jika tidak ada → redirect ke login
- Jika ada tapi role salah untuk page tertentu → redirect atau hide elements

### Logout
```
1. User klik menu user → "Keluar"
2. System hapus session dari localStorage
3. Redirect ke index.html (login page)
```

---

## 📊 Alur Data

### Data Loading Strategy

```
Page Load
  ↓
Check culinaryCache (in-memory)
  ├─ Ada → Use cache
  └─ Tidak ada → Check localStorage
       ├─ Ada → Load dari localStorage → Cache ke memory
       └─ Tidak ada → Fetch culinary.json → Save ke localStorage → Cache
```

### CRUD Operations (Admin)

#### Create (Tambah)
```
1. Admin klik "Tambah Kuliner"
2. Modal form terbuka (kosong)
3. Admin isi form
4. Klik "Simpan"
5. Validasi form
6. Extract data dari form → itemFromForm()
7. Generate slug dari nama
8. Push ke array (unshift untuk prepend)
9. Save ke localStorage + cache
10. Re-render table
11. Show success toast
12. Close modal
```

#### Read (Lihat)
```
Data Master Page Load
  ↓
loadCulinaryData()
  ↓
Populate table dengan semua data
  ↓
Render row per item dengan renderDataMaster()
```

#### Update (Edit)
```
1. Admin klik "Edit" pada row
2. Modal form terbuka (pre-filled dengan data item)
3. Admin ubah field yang perlu
4. Klik "Simpan"
5. Validasi form
6. Extract data dari form
7. Merge dengan item existing di index yang sama
8. Save ke localStorage + cache
9. Re-render table
10. Show success toast
11. Close modal
```

#### Delete (Hapus)
```
1. Admin klik "Hapus" pada row
2. Confirm dialog (browser default atau custom)
3. Jika confirm:
   - Splice item dari array berdasarkan index
   - Save updated array ke localStorage + cache
   - Re-render table
   - Show success toast
4. Jika cancel:
   - Do nothing
```

---

## 🎯 User Journeys

### Journey 1: Wisatawan Cari Kuliner
```
1. Buka website → Lihat login
2. Login sebagai user (atau register jika ada)
3. Masuk dashboard → Lihat grid kuliner
4. Gunakan search: ketik "empal"
5. Klik card "Empal Gentong"
6. Baca detail lengkap (sejarah, bahan, keunikan)
7. Scroll ke section "Lokasi"
8. Klik "Lihat di Peta" pada salah satu lokasi
9. Peta zoom ke marker lokasi warung
10. Klik marker → Popup dengan info
11. Klik "Rute" → Buka Google Maps
12. Navigate ke lokasi warung
```

### Journey 2: Admin Tambah Kuliner Baru
```
1. Login sebagai admin
2. Klik menu "Data Master" di sidebar
3. Lihat table semua kuliner existing
4. Klik tombol "Tambah Kuliner"
5. Modal form terbuka
6. Isi data:
   - Nama: Sate Kalong
   - Kategori: Berkuah
   - Bahan: Daging Kambing
   - Harga: Rp 30.000
   - Status: Aktif
   - Upload gambar
   - Isi badge, tags, summary, history, dll
   - Input locations dalam format JSON
7. Klik "Simpan"
8. Modal close, toast success muncul
9. Table refresh, item baru muncul di atas
10. Klik "Dashboard" untuk lihat di catalog
11. Item baru muncul di grid
12. Klik untuk verify detail page
```

### Journey 3: User Filter Kategori
```
1. Di dashboard, user lihat banyak kuliner
2. User hanya tertarik makanan berkuah
3. Klik dropdown "Kategori"
4. Pilih "Berkuah"
5. Grid filter instant, hanya showing:
   - Empal Gentong
   - Mie Koclok
6. Counter update: "Menampilkan 2 dari 6 kuliner"
7. User klik "Semua Kategori" untuk reset
8. Grid kembali show semua item
```

---

## 🎨 Design System

### Brand Colors
- **Primary:** `#e74c3c` (Merah Cirebon) - Brand color
- **Secondary:** `#2c3e50` (Slate) - Text dan accents
- **Success:** `#27ae60` (Hijau) - Success states
- **Danger:** `#e74c3c` (Merah) - Errors dan delete
- **Warning:** `#f39c12` (Kuning) - Warnings
- **Info:** `#3498db` (Biru) - Info messages

### Category Colors
- **Berkuah:** `#3498db` (Biru)
- **Nasi:** `#27ae60` (Hijau)
- **Jajanan:** `#f39c12` (Kuning/Orange)

### Typography
- **Headings:** Lora (Serif) - Elegant, traditional feel
- **Body:** Inter (Sans-serif) - Modern, readable

### Spacing
- **Card Padding:** 1.5rem
- **Section Gap:** 3rem
- **Grid Gap:** 1.5rem
- **Button Padding:** 0.75rem 1.5rem

### Shadows
```css
/* Card shadow */
box-shadow: 0 2px 8px rgba(0,0,0,0.1);

/* Card hover */
box-shadow: 0 4px 16px rgba(0,0,0,0.15);

/* Modal */
box-shadow: 0 8px 32px rgba(0,0,0,0.2);
```

### Border Radius
- **Cards:** 12px
- **Buttons:** 8px
- **Images:** 8px (top) atau 12px (standalone)
- **Inputs:** 6px

---

## 📱 Responsive Behavior

### Mobile (< 768px)
- **Sidebar:** Collapsed, toggle dengan hamburger
- **Grid:** 1 kolom
- **Stats:** Stack vertical
- **Topbar:** Compact, hamburger icon
- **Map:** Full width, height 300px
- **Modal:** Full screen overlay

### Tablet (768px - 1024px)
- **Sidebar:** Fixed overlay, bisa toggle
- **Grid:** 2 kolom
- **Stats:** 2 kolom
- **Map:** Full width, height 400px
- **Modal:** 80% width

### Desktop (> 1024px)
- **Sidebar:** Fixed permanent (260px width)
- **Grid:** 3-4 kolom
- **Stats:** 3 kolom horizontal
- **Map:** Full width, height 500px
- **Modal:** Max-width 600px, centered

---

## 🚀 Performance

### Loading Strategy
1. **HTML First:** Static HTML loads instantly
2. **CSS Inline Critical:** Above-fold styles inline
3. **JS Deferred:** app.js loads dengan defer
4. **Images Lazy:** Catalog images lazy load (jika implemented)
5. **Cache:** localStorage cache untuk data

### Optimization
- **In-Memory Cache:** `culinaryCache` prevents repeated localStorage reads
- **Debounce Search:** Search input debounce 300ms
- **CSS Variables:** Reusable design tokens
- **Minimal Dependencies:** Hanya Leaflet sebagai external lib

---

## 🔧 Teknologi Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling dengan custom properties
- **Vanilla JavaScript** - ES6+, no framework

### Libraries
- **Leaflet 1.9.4** - Mapping library
- **OpenStreetMap** - Map tiles provider

### Storage
- **localStorage** - Client-side persistence
- **In-memory cache** - Runtime optimization

### Fonts
- **Google Fonts:**
  - Lora (serif)
  - Inter (sans-serif)

### Tools
- **Git** - Version control
- **Browser DevTools** - Debugging
- **Live Server** - Development server

---

## 🎬 Skenario Video Penjelasan

### Video 1: Overview (2-3 menit)
**Outline:**
1. **Intro (0:00-0:15)**
   - Opening shot: Logo Rasa Nusantara
   - Voiceover: "Rasa Nusantara - Katalog Digital Kuliner Cirebon"

2. **Problem Statement (0:15-0:30)**
   - Narasi: "Sulitnya menemukan info lengkap kuliner Cirebon"
   - Visual: Stock footage wisatawan bingung

3. **Solution (0:30-1:00)**
   - Show login page
   - Login sebagai user
   - Dashboard reveal dengan smooth transition

4. **Features Tour (1:00-2:30)**
   - **Catalog Grid:** Scroll dan hover cards
   - **Search:** Ketik "empal" → hasil filter
   - **Detail Page:** Klik card → show detail lengkap
   - **Map:** Interaksi dengan markers
   - **Filter:** Demo filter kategori

5. **Admin Features (2:30-2:50)**
   - Quick shot Data Master page
   - Show modal form
   - Narasi: "Admin bisa manage data lengkap"

6. **Closing (2:50-3:00)**
   - CTA: "Jelajahi Kuliner Cirebon Sekarang"
   - Show all 6 kuliner cards montage

### Video 2: User Tutorial (3-4 menit)
**Outline:**
1. **Login (0:00-0:20)**
   - Show login form
   - Input credentials
   - Explain roles

2. **Dashboard Navigation (0:20-0:50)**
   - Sidebar menu walkthrough
   - Stats explanation
   - Topbar features

3. **Browsing Kuliner (0:50-1:30)**
   - Scroll catalog
   - Hover effects
   - Badge meanings
   - Category icons

4. **Search & Filter (1:30-2:00)**
   - Demo search by name
   - Demo category filter
   - Show real-time filtering

5. **Detail Page (2:00-3:00)**
   - Klik card → detail
   - Scroll semua sections
   - Explain setiap bagian (sejarah, bahan, dll)

6. **Using Map (3:00-3:40)**
   - Show map view
   - Click markers
   - Use focus button
   - Navigate to Google Maps

7. **Tips & Tricks (3:40-4:00)**
   - Keyboard shortcuts (jika ada)
   - Best practices

### Video 3: Admin Tutorial (4-5 menit)
**Outline:**
1. **Login as Admin (0:00-0:15)**
   - Admin credentials
   - Access differences

2. **Data Master Overview (0:15-0:40)**
   - Table view explanation
   - Columns breakdown
   - Action buttons

3. **Adding New Item (0:40-2:00)**
   - Klik "Tambah Kuliner"
   - Fill form step-by-step:
     - Basic info (nama, kategori, harga)
     - Image upload
     - Long text (summary, history)
     - Arrays (tags, highlights)
     - JSON (locations)
   - Click "Simpan"
   - Show toast notification
   - Verify in table dan dashboard

4. **Editing Item (2:00-3:00)**
   - Klik "Edit" button
   - Modal pre-filled
   - Change some fields
   - Save dan verify

5. **Deleting Item (3:00-3:30)**
   - Klik "Hapus"
   - Confirm dialog
   - Item removed
   - Toast notification

6. **Best Practices (3:30-4:30)**
   - Naming conventions untuk slug
   - Image path format
   - JSON format untuk locations
   - Array input syntax
   - Status management

7. **Common Issues (4:30-5:00)**
   - Troubleshooting tips
   - Data validation errors
   - How to recover deleted items (localStorage backup)

### Video 4: Technical Deep Dive (5-7 menit)
**Untuk developer yang ingin fork/modify**

1. **Project Structure (0:00-1:00)**
   - File tree walkthrough
   - Key files explanation
   - CSS architecture

2. **Code Walkthrough (1:00-3:00)**
   - app.js structure
   - Main functions
   - Data flow
   - Event handlers

3. **Customization Guide (3:00-5:00)**
   - Change colors
   - Add new fields
   - Modify layouts
   - Add new pages

4. **Deployment (5:00-6:00)**
   - Static hosting options
   - Configuration needed
   - Domain setup

5. **Future Enhancements (6:00-7:00)**
   - Backend integration ideas
   - Mobile app potential
   - Advanced features suggestions

---

## 📝 Script Narasi Video (Bahasa Indonesia)

### Video 1: Overview
```
[0:00] Selamat datang di Rasa Nusantara - platform digital untuk 
menjelajahi kekayaan kuliner Cirebon.

[0:15] Pernahkah Anda kesulitan menemukan informasi lengkap tentang 
makanan khas Cirebon? Dimana menemukannya, apa sejarahnya, bagaimana rasanya?

[0:30] Rasa Nusantara hadir sebagai solusi. Mari kita lihat cara kerjanya.
Pertama, login dengan akun Anda.

[0:45] Ini adalah dashboard utama. Anda bisa melihat 6 kuliner ikonik 
Cirebon dalam tampilan yang menarik.

[1:00] Gunakan search bar untuk mencari kuliner spesifik. Misalnya, 
ketik "empal" dan sistem akan filter hasil secara real-time.

[1:15] Klik salah satu card untuk melihat detail lengkap. Anda akan 
mendapat informasi sejarah, bahan-bahan, cara penyajian, hingga 
keunikan dari setiap kuliner.

[1:35] Scroll ke bawah untuk melihat daftar lokasi warung rekomendasi 
lengkap dengan peta interaktif.

[1:50] Klik marker di peta untuk info detail, dan tombol "Rute" akan 
membawa Anda ke Google Maps untuk navigasi.

[2:10] Anda juga bisa filter berdasarkan kategori - Berkuah, Nasi, 
atau Jajanan.

[2:25] Untuk admin, ada halaman Data Master dimana Anda bisa menambah, 
mengedit, atau menghapus data kuliner dengan mudah.

[2:45] Jelajahi kekayaan kuliner Cirebon sekarang di Rasa Nusantara!
```

---

## 💡 Keunikan & Nilai Jual

### Apa yang Membedakan?

1. **Fokus Lokal Mendalam**
   - Spesifik untuk Cirebon, bukan generic food catalog
   - Informasi sejarah dan budaya mendalam
   - Lokasi warung lokal, bukan franchise

2. **Peta Interaktif**
   - Bukan hanya list alamat
   - Visual map dengan markers
   - Direct integration ke Google Maps

3. **Role-Based Management**
   - User bisa browse
   - Admin bisa manage
   - Clear separation of concerns

4. **Offline-First Architecture**
   - localStorage caching
   - Bisa akses data yang sudah di-load tanpa internet
   - Fast loading setelah initial visit

5. **Responsive & Mobile-Friendly**
   - Work di semua device sizes
   - Touch-optimized untuk mobile
   - Sidebar collapse untuk layar kecil

6. **Detail Komprehensif**
   - Tidak cuma nama dan foto
   - Sejarah lengkap
   - Konteks budaya
   - Multiple locations per item

---

## 🎯 Target Metrics

### User Engagement
- **Bounce Rate:** < 40%
- **Average Session Duration:** > 3 menit
- **Pages per Session:** > 4 halaman
- **Return Visitor Rate:** > 30%

### Content
- **Kuliner Items:** Target 20+ items dalam 3 bulan
- **Locations:** Min 2 lokasi per kuliner
- **Image Quality:** High-res, professional photos

### Technical
- **Page Load Time:** < 2 detik
- **Mobile Performance Score:** > 85 (Lighthouse)
- **Accessibility Score:** > 90 (WCAG AA)

---

## 🌟 Potensi Pengembangan

### Short-term (1-3 bulan)
1. **User Registration** - Allow users to create accounts
2. **Reviews & Ratings** - User-generated ratings
3. **Favorites** - Save favorite kuliner
4. **Share** - Social media sharing
5. **Print Mode** - Printable detail pages

### Mid-term (3-6 bulan)
1. **Backend API** - Migrate to server-side database
2. **Image Upload** - Real file upload system
3. **Multi-language** - English version
4. **Advanced Search** - Filters by price, rating, location
5. **Recommendations** - AI-powered suggestions

### Long-term (6-12 bulan)
1. **Mobile App** - React Native/Flutter app
2. **User Contributions** - Crowd-sourced data
3. **Events Calendar** - Food festivals, markets
4. **E-commerce Integration** - Order online
5. **VR Tour** - Virtual warung tours

---

**Dibuat untuk melestarikan warisan kuliner Cirebon 🍲**
