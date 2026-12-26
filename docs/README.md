# Rasa Nusantara — Katalog Kuliner Cirebon

Aplikasi web katalog kuliner tradisional Cirebon dengan sistem manajemen data berbasis peran, peta interaktif, dan halaman detail komprehensif.

## Halaman

| File | Deskripsi |
|------|-----------|
| [`index.html`](../index.html) | Login — split-screen, validasi kredensial |
| [`dashboard.html`](../dashboard.html) | Beranda — catalog grid, search/filter, peta, rekomendasi |
| [`data-master.html`](../data-master.html) | Admin panel — tabel CRUD kuliner (admin only) |
| [`detail.html`](../detail.html) | Detail dinamis — render berdasarkan `?id=slug` |
| `pages/details/*.html` | Static fallback per kuliner (legacy) |

## Kredensial

| Role | Username | Password | Label |
|------|----------|----------|-------|
| Admin | `admin` | `admin123` | Kurator Budaya |
| User | `user` | `user123` | Penjelajah Kuliner |

## Data Kuliner (6 item)

| Nama | Kategori | Harga | Badge |
|------|----------|-------|-------|
| Empal Gentong | Berkuah | Rp 25.000 | Ikon Kota |
| Nasi Jamblang | Nasi | Rp 15.000 | Favorit |
| Nasi Lengko | Nasi | Rp 10.000 | Sehat |
| Docang | Berkuah | Rp 12.000 | Sarapan |
| Tahu Gejrot | Jajanan | Rp 8.000 | Jajanan |
| Mie Koclok | Berkuah | Rp 20.000 | Hangat |

## Teknologi

- **Vanilla JS (ES6+)** — tanpa framework, satu file [`assets/js/app.js`](../assets/js/app.js)
- **Leaflet 1.9.4** + **OpenStreetMap** — peta interaktif
- **localStorage** — session dan data cache
- **Google Fonts** — Lora (serif heading) + Inter (body)

## Arsitektur Data

```
Sumber: data/culinary.json
  ↓ fetch()
localStorage (rasa_nusantara_kuliner)
  ↓
culinaryCache (in-memory)
  ↓
DOM render
```

Mutasi (admin): `form → itemFromForm() → array splice/unshift → saveKulinerData() → localStorage`

## Struktur File

```
rasa-nusantara-demo/
├── index.html              # Login
├── dashboard.html          # Dashboard utama
├── data-master.html        # Admin CRUD
├── detail.html             # Detail dinamis (?id=slug)
├── pages/details/          # Static detail fallback (legacy)
├── assets/
│   ├── css/
│   │   ├── style.css       # Login page styles
│   │   └── dashboard.css   # App styles
│   ├── js/
│   │   └── app.js          # Semua logika (582 baris)
│   └── images/             # Foto kuliner
└── data/
    └── culinary.json       # Data source (6 items)
```

## Menjalankan Lokal

### Versi PHP + MySQL

Versi yang dipakai untuk tugas database dimulai dari [`index.php`](../index.php),
bukan `index.html`. Panduan import database, konfigurasi `.env`, dan deployment
ada di [`PANDUAN-PHP-MYSQL.md`](PANDUAN-PHP-MYSQL.md).

### Demo HTML statis

Karena ada `fetch()` ke `data/culinary.json`, butuh local server — tidak bisa dibuka langsung via `file://`.

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .

# VS Code: Live Server extension
```

Buka `http://localhost:8080`

## Fungsi Utama di app.js

| Fungsi | Baris | Deskripsi |
|--------|-------|-----------|
| `handleLogin()` | 194 | Submit form login |
| `guardAppPage()` | 215 | Validasi session, redirect jika tidak ada |
| `loadCulinaryData()` | 80 | Load data (cache → localStorage → fetch) |
| `saveKulinerData()` | 112 | Simpan ke localStorage + cache |
| `renderSharedChrome()` | 125 | Render sidebar & topbar dari session |
| `renderCatalogCard()` | 267 | Render satu card kuliner |
| `restrictUserNavigation()` | 260 | Sembunyikan link admin untuk role user |
| `initLeafletMap()` | — | Initialize peta Leaflet |
| `focusMapLocation()` | — | Zoom ke marker slug tertentu |
| `openModal()` | — | Buka modal tambah/edit |
| `itemFromForm()` | — | Extract data dari form modal |

## Navigasi Sidebar

- **Beranda** → `dashboard.html`
- **Data Master Kuliner** → `data-master.html` *(admin only, `data-admin-only`)*
- **Rekomendasi Kuliner** → `dashboard.html#recommendations`
- **Peta Lokasi Wisata** → `dashboard.html#culinary-map`
- **Tentang Kami** → `dashboard.html#about`

## Catatan Keamanan

Aplikasi ini adalah **demo/prototype**. Tidak production-ready karena:
- Password plain text di JavaScript
- `innerHTML` untuk render data form (potensi XSS)
- Session tidak expire
- localStorage bisa dimanipulasi via DevTools

Lihat [`docs/PANDUAN-LENGKAP.md`](PANDUAN-LENGKAP.md) untuk rekomendasi migrasi ke backend.

## Dokumentasi

| Dokumen | Isi |
|---------|-----|
| [`docs/PANDUAN-LENGKAP.md`](PANDUAN-LENGKAP.md) | Panduan teknis lengkap, development guide |
| [`docs/PENJELASAN-WEBSITE.md`](PENJELASAN-WEBSITE.md) | Penjelasan fitur, user journey, design system |
| [`docs/PANDUAN-VIDEO.md`](PANDUAN-VIDEO.md) | Script & outline 3 video penjelasan |
