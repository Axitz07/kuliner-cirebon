# Menjalankan versi PHP + MySQL

Versi PHP memakai `index.php`, `dashboard.php`, `data-master.php`, dan `detail.php`.
Login membaca tabel `pengguna`; katalog membaca tabel `kuliner`, `kategori`, dan
`lokasi_kuliner` melalui `api/culinary.php`.

## Lokal

1. Buat database dengan mengimpor `database/db_rasa_nusantara_revisi.sql` ke MySQL/phpMyAdmin.
2. Salin `.env.example` menjadi `.env`, lalu isi kredensial MySQL lokal.
3. Jalankan dari folder proyek:

   ```bash
   php -S localhost:8000
   ```

4. Buka `http://localhost:8000/index.php`.

Akun contoh dari SQL: `admin@rasanusantara.id` / `password123` dan
`gilang.pratama@gmail.com` / `password123`.

## Hosting

Unggah seluruh proyek ke hosting yang menyediakan **PHP 8+ dan MySQL** (misalnya
cPanel/shared hosting). Import file SQL lewat phpMyAdmin hosting, lalu buat `.env`
di server berdasarkan `.env.example`. `.env` tidak boleh diunggah ke Git.

GitHub Pages hanya melayani HTML/CSS/JS; ia tidak menjalankan PHP dan tidak
menyediakan MySQL. Repository GitHub tetap boleh berisi source PHP dan file SQL
dummy untuk penilaian, tetapi aplikasi PHP harus dideploy ke hosting PHP/MySQL.

Folder `database/` berisi struktur dan data contoh, bukan backup database hosting
produksi. Jangan commit file `.env`, dump produksi, atau kredensial hosting.
