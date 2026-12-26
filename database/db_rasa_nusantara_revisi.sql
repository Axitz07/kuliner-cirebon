-- ==========================================================
-- DATABASE: db_rasa_nusantara (REVISI STRUKTUR RELASI)
-- PROYEK  : Rasa Nusantara - Sistem Informasi Katalog Kuliner Cirebon
-- ==========================================================

CREATE DATABASE IF NOT EXISTS `db_rasa_nusantara`
DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE `db_rasa_nusantara`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `lokasi_kuliner`;
DROP TABLE IF EXISTS `kuliner`;
DROP TABLE IF EXISTS `kategori`;
DROP TABLE IF EXISTS `pengguna`;
SET FOREIGN_KEY_CHECKS = 1;

-- ==========================================================
-- 1. STRUKTUR TABEL PENGGUNA (Berdiri sendiri / tanpa FK ke kuliner)
-- ==========================================================
CREATE TABLE `pengguna` (
  `id_pengguna` INT(11) NOT NULL AUTO_INCREMENT,
  `nama` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_pengguna`),
  UNIQUE KEY `uk_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- 2. STRUKTUR TABEL KATEGORI (Tabel Baru - Parent dari Kuliner)
-- ==========================================================
CREATE TABLE `kategori` (
  `id_kategori` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_kategori` VARCHAR(100) NOT NULL,
  `deskripsi_kategori` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_kategori`),
  UNIQUE KEY `uk_nama_kategori` (`nama_kategori`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- 3. STRUKTUR TABEL KULINER (Relasi FK ke kategori, tanpa id_pengguna)
-- ==========================================================
CREATE TABLE `kuliner` (
  `id_kuliner` INT(11) NOT NULL AUTO_INCREMENT,
  `id_kategori` INT(11) NOT NULL,
  `nama_kuliner` VARCHAR(150) NOT NULL,
  `deskripsi` TEXT NOT NULL,
  `bahan_utama` TEXT NOT NULL,
  `gambar` VARCHAR(255) DEFAULT NULL,
  `status` ENUM('aktif', 'nonaktif') NOT NULL DEFAULT 'aktif',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_kuliner`),
  KEY `fk_kuliner_kategori` (`id_kategori`),
  CONSTRAINT `fk_kuliner_kategori` FOREIGN KEY (`id_kategori`)
    REFERENCES `kategori` (`id_kategori`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- 4. STRUKTUR TABEL LOKASI_KULINER (Relasi FK ke kuliner)
-- ==========================================================
CREATE TABLE `lokasi_kuliner` (
  `id_lokasi` INT(11) NOT NULL AUTO_INCREMENT,
  `id_kuliner` INT(11) NOT NULL,
  `nama_tempat` VARCHAR(150) NOT NULL,
  `alamat` TEXT NOT NULL,
  `kecamatan` VARCHAR(100) NOT NULL,
  `latitude` DECIMAL(10,7) NOT NULL,
  `longitude` DECIMAL(10,7) NOT NULL,
  `jam_operasional` VARCHAR(100) NOT NULL,
  `no_telepon` VARCHAR(20) DEFAULT NULL,
  PRIMARY KEY (`id_lokasi`),
  KEY `fk_lokasi_kuliner` (`id_kuliner`),
  CONSTRAINT `fk_lokasi_kuliner` FOREIGN KEY (`id_kuliner`)
    REFERENCES `kuliner` (`id_kuliner`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- DATA DUMMY: 25 RECORD TABEL PENGGUNA (1 Admin + 24 User)
-- Password default (bcrypt hash untuk 'password123')
-- ==========================================================
INSERT INTO `pengguna` (`id_pengguna`, `nama`, `email`, `password`, `role`) VALUES
(1, 'Admin Rasa Nusantara', 'admin@rasanusantara.id', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
(2, 'Raden Gilang Pratama', 'gilang.pratama@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(3, 'Neng Sinta Maharani', 'sinta.maharani@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(4, 'Ahmad Fauzi Hidayat', 'ahmad.fauzi@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(5, 'Dewi Kartika Sari', 'dewi.kartika@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(6, 'Bagus Setiawan', 'bagus.setiawan@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(7, 'Rina Wulandari', 'rina.wulandari@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(8, 'Dedi Kurniawan', 'dedi.kurniawan@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(9, 'Fitriani Nurhaliza', 'fitri.nurhaliza@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(10, 'Reza Pahlevi', 'reza.pahlevi@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(11, 'Ayu Lestari', 'ayu.lestari@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(12, 'Ilham Ramadhan', 'ilham.ramadhan@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(13, 'Putri Amelia', 'putri.amelia@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(14, 'Hendra Wijaya', 'hendra.wijaya@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(15, 'Nadia Safitri', 'nadia.safitri@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(16, 'Fajar Nugraha', 'fajar.nugraha@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(17, 'Sri Wahyuni', 'sri.wahyuni@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(18, 'Dimas Pratama', 'dimas.pratama@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(19, 'Anisa Rahmawati', 'anisa.rahma@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(20, 'Yoga Permana', 'yoga.permana@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(21, 'Tari Puspitasari', 'tari.puspita@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(22, 'Rizky Maulana', 'rizky.maulana@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(23, 'Mega Utami', 'mega.utami@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(24, 'Arif Budiman', 'arif.budiman@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
(25, 'Indah Permatasari', 'indah.permata@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

-- ==========================================================
-- DATA DUMMY: 5 RECORD TABEL KATEGORI
-- ==========================================================
INSERT INTO `kategori` (`id_kategori`, `nama_kategori`, `deskripsi_kategori`) VALUES
(1, 'Makanan Berkuah', 'Hidangan khas Cirebon yang disajikan dengan kuah kaldu, santan, atau rempah hangat.'),
(2, 'Makanan Berat', 'Hidangan utama mengenyangkan berbahan dasar nasi, lontong, daging, atau lauk pauk lengkap.'),
(3, 'Jajanan & Camilan', 'Kudapan ringan tradisional khas Cirebon yang cocok disantap di sela waktu makan.'),
(4, 'Oleh-Oleh', 'Produk kuliner kering, bumbu khas, maupun buah tangan tahan lama khas Cirebon.'),
(5, 'Minuman Khas', 'Minuman tradisional segar maupun sirup legendaris khas Cirebon.');

-- ==========================================================
-- DATA DUMMY: 25 RECORD TABEL KULINER KHAS CIREBON
-- id_kategori: 1=Makanan Berkuah, 2=Makanan Berat, 3=Jajanan & Camilan, 4=Oleh-Oleh, 5=Minuman Khas
-- ==========================================================
INSERT INTO `kuliner` (`id_kuliner`, `id_kategori`, `nama_kuliner`, `deskripsi`, `bahan_utama`, `gambar`, `status`) VALUES
(1, 1, 'Empal Gentong', 'Kuliner ikonik Cirebon berupa sup daging dan jeroan sapi berkuah santan kuning gurih yang dimasak menggunakan periuk tanah liat (gentong) di atas kayu bakar.', 'Daging sapi, babat, usus sapi, santan, kunyit, serai, daun kucai, cabai bubuk', 'assets/images/empal-gentong.jpeg', 'aktif'),
(2, 2, 'Nasi Jamblang', 'Nasi putih pulen yang dibungkus daun jati untuk menjaga aroma dan kelembapannya, disajikan prasmanan dengan puluhan lauk khas seperti sambal goreng, blakutak, dan sate kentang.', 'Nasi putih, daun jati, cumi hitam (blakutak), sambal goreng, perkedel, tempe goreng', 'assets/images/nasi-jamblang.jpeg', 'aktif'),
(3, 3, 'Tahu Gejrot', 'Tahu pong khas Cirebon yang dipotong kecil lalu disiram kuah gula merah, asam jawa, dan kecap, disajikan bersama ulekan kasar bawang merah, bawang putih, dan cabai rawit.', 'Tahu pong, gula merah, air asam jawa, bawang merah, bawang putih, cabai rawit hijau', 'assets/images/tahu-gejrot.jpeg', 'aktif'),
(4, 1, 'Docang', 'Hidangan sarapan legendaris berisi potongan lontong, daun singkong, tauge, parutan kelapa, dan kerupuk yang disiram kuah dage (oncom) beraroma khas.', 'Lontong, daun singkong, tauge, dage/oncom, kelapa parut, kerupuk putih', 'assets/images/docang.jpeg', 'aktif'),
(5, 1, 'Mie Koclok', 'Mie kuning tebal yang dikocok dalam air mendidih lalu disiram kuah kaldu ayam kental putih berpadu santan, dilengkapi suwiran ayam, telur rebus, dan bawang goreng.', 'Mie kuning basah, kaldu ayam, santan, tepung maizena, suwiran ayam, telur rebus, kol', 'assets/images/mie-koclok.jpg', 'aktif'),
(6, 2, 'Sega Lengko', 'Nasi putih hangat dengan taburan potongan tempe goreng, tahu goreng, tauge rebus, mentimun cincang, daun kucai, siraman bumbu kacang gurih, dan kecap manis.', 'Nasi putih, tempe, tahu, tauge, mentimun, daun kucai, sambal kacang, kecap manis', 'assets/images/lengko.jpeg', 'aktif'),
(7, 4, 'Kerupuk Melarat', 'Kerupuk warna-warni khas Cirebon yang digoreng tanpa minyak goreng melainkan menggunakan pasir sungai bersih yang sudah disangrai panas.', 'Tepung tapioka, bawang putih, ketumbar, garam, pewarna makanan, pasir sangrai', 'assets/images/kerupuk-melarat.jpg', 'aktif'),
(8, 3, 'Rujak Kangkung', 'Kangkung rebus segar yang disajikan dengan sambal asem pedas manis berbahan dasar terasi khas Cirebon, gula merah, asam jawa, dan cabai.', 'Kangkung segar, terasi Cirebon, cabai rawit, gula merah, asam jawa, bawang putih', 'assets/images/rujak-kangkung.jpg', 'aktif'),
(9, 2, 'Sate Kalong', 'Sate berbahan daging kerbau yang dihaluskan dan dibumbui rempah manis gurih menyerupai dendeng, dibakar di atas arang dan dijual mulai sore hingga malam hari.', 'Daging kerbau giling, gula merah, ketumbar, lengkuas, bawang merah, kecap manis', 'assets/images/sate-kalong.jpg', 'aktif'),
(10, 2, 'Pedesan Entog', 'Olahan daging entog (itik manila) empuk yang dimasak dengan bumbu rempah melimpah dan cabai rawit dalam jumlah banyak sehingga menghasilkan cita rasa pedas nendang.', 'Daging entog, cabai rawit merah, bawang merah, kunyit, jahe, serai, daun jeruk', 'assets/images/pedesan-entog.jpg', 'aktif'),
(11, 3, 'Kue Tapel', 'Kue dadar tipis renyah berbahan tepung beras dan kelapa parut yang diisi irisan pisang raja manis serta lelehan gula merah hangat.', 'Tepung beras, kelapa parut, pisang raja, gula merah, garam, air', 'assets/images/kue-tapel.jpg', 'aktif'),
(12, 4, 'Kue Gapit', 'Camilan kering renyah yang dipanggang dengan cara dijepit cetakan besi bermotif, tersedia dalam varian rasa keju, wijen, kencur, hingga gula merah.', 'Tepung tapioka, tepung terigu, santan, telur, wijen, gula pasir, kencur', 'assets/images/kue-gapit.jpg', 'aktif'),
(13, 2, 'Nasi Bogana', 'Nasi gurih berbumbu rempah khas keraton Cirebon yang disajikan dengan suwiran ayam opor, telur pindang, tempe orek, dan sambal goreng.', 'Nasi putih, santan, ayam kampung, telur pindang, tempe, lengkuas, daun salam', 'assets/images/nasi-bogana.jpg', 'aktif'),
(14, 1, 'Bubur Sop Ayam', 'Perpaduan unik bubur nasi lembut yang disiram kuah sop ayam bening berbumbu rempah, diberi suwiran ayam, kol, bihun goreng, dan kerupuk.', 'Beras, kaldu ayam, daging ayam, bihun, kol, daun bawang, kecap manis, kerupuk', 'assets/images/bubur-sop.jpg', 'aktif'),
(15, 4, 'Kerupuk Udang Cirebon', 'Kerupuk renyah dengan aroma udang rebon asli pesisir Cirebon yang kuat, menjadi buah tangan wajib wisatawan.', 'Tepung tapioka, udang segar/rebon, bawang putih, gula, garam', 'assets/images/kerupuk-udang.jpg', 'aktif'),
(16, 1, 'Empal Asem', 'Varian segar dari Empal Gentong yang menggunakan kuah bening kaldu sapi tanpa santan dengan tambahan belimbing wuluh sehingga terasa asam menyegarkan.', 'Daging sapi, belimbing wuluh, tomat hijau, bawang merah, bawang putih, daun bawang', 'assets/images/empal-asem.jpg', 'aktif'),
(17, 2, 'Gado-Gado Ayam Cirebon', 'Gado-gado khas Cirebon dengan isian lontong, sayuran rebus, tahu, telur, dan suwiran ayam yang disiram bumbu kacang encer berpadu kuah opor kuning.', 'Lontong, kacang panjang, tauge, tahu, ayam suwir, saus kacang, kuah santan kuning', 'assets/images/gado-gado-ayam.jpg', 'aktif'),
(18, 1, 'Grombyang Cirebon', 'Hidangan daging sapi berkuah hitam gurih dari kluwek dan kelapa sangrai parut dengan porsi kuah yang lebih banyak dibandingkan isinya.', 'Daging sapi, sandung lamur, kluwek, kelapa sangrai, ketumbar, serai', 'assets/images/grombyang.jpg', 'aktif'),
(19, 5, 'Es Cuwing', 'Minuman segar tradisional berisi cincau hijau lembut dari daun cuwing, bubur sumsum, santan gurih, es serut, dan sirup gula merah.', 'Daun cuwing, tepung beras, santan, gula merah, daun pandan, es batu', 'assets/images/es-cuwing.jpg', 'aktif'),
(20, 5, 'Sirup Tjampolay', 'Sirup legendaris khas Cirebon sejak 1936 yang terkenal dengan rasa pisang susu, mangga gedong, rozen roos, dan asam jeruk.', 'Gula pasir murni, air, ekstrak buah alami, perisa pisang susu', 'assets/images/sirup-tjampolay.jpg', 'aktif'),
(21, 4, 'Terasi Udang Rebon', 'Bumbu penyedap fermentasi udang rebon berkualitas tinggi dari pesisir Cirebon yang beraroma sedap dan menjadi rahasia kelezatan sambal Cirebon.', 'Udang rebon segar, garam laut', 'assets/images/terasi-cirebon.jpg', 'aktif'),
(22, 4, 'Rengginang Terasi', 'Rengginang ketan renyah yang dibumbui terasi udang khas Cirebon sehingga menghasilkan rasa gurih umami yang khas.', 'Beras ketan putih, terasi Cirebon, bawang putih, garam', 'assets/images/rengginang.jpg', 'aktif'),
(23, 3, 'Sambal Asem', 'Sajian sayur rebus seperti kangkung, tauge, dan jantung pisang yang disiram sambal kacang bercampur asam jawa dan terasi bakar.', 'Kangkung, jantung pisang, kacang tanah, terasi, asam jawa, gula merah, cabai', 'assets/images/sambal-asem.jpg', 'aktif'),
(24, 2, 'Pepes Ayam Khas Cirebon', 'Potongan ayam kampung yang dimarinasi bumbu kuning dan daun kemangi lalu dibungkus daun pisang dan dikukus serta dibakar hingga harum.', 'Ayam kampung, daun kemangi, kunyit, kemiri, serai, cabai merah, daun pisang', 'assets/images/pepes-ayam.jpg', 'aktif'),
(25, 5, 'Es Tape Ketan Bakung', 'Minuman manis menyegarkan dari fermentasi ketan hijau khas Desa Bakung Cirebon yang disajikan dingin dengan es batu.', 'Beras ketan putih, daun katuk (pewarna alami hijau), ragi tape, gula pasir', 'assets/images/es-tape-bakung.jpg', 'aktif');

-- ==========================================================
-- DATA DUMMY: 25 RECORD TABEL LOKASI_KULINER (Koordinat Cirebon)
-- ==========================================================
INSERT INTO `lokasi_kuliner` (`id_lokasi`, `id_kuliner`, `nama_tempat`, `alamat`, `kecamatan`, `latitude`, `longitude`, `jam_operasional`, `no_telepon`) VALUES
(1, 1, 'Empal Gentong H. Apud', 'Jl. Ir. H. Juanda No. 24, Battembat', 'Tengah Tani', -6.7098420, 108.5326150, '09.00 - 21.00 WIB', '0231-211055'),
(2, 1, 'Empal Gentong Krucuk 1', 'Jl. Slamet Riyadi No. 1-5, Kesenden', 'Kejaksan', -6.7052180, 108.5568420, '06.30 - 21.30 WIB', '0231-202635'),
(3, 1, 'Empal Gentong Amarta', 'Jl. Ir. H. Juanda No. 37, Battembat', 'Tengah Tani', -6.7095100, 108.5312040, '09.00 - 21.00 WIB', '0812-2234-8890'),
(4, 2, 'Nasi Jamblang Mang Dul', 'Jl. Dr. Cipto Mangunkusumo No. 8, Pekiringan', 'Kesambi', -6.7186410, 108.5509120, '06.00 - 23.00 WIB', '0231-206564'),
(5, 2, 'Nasi Jamblang Ibu Nur', 'Jl. Cangkring 2 No. 34, Kejaksan', 'Kejaksan', -6.7126890, 108.5553210, '07.00 - 21.00 WIB', '0231-204133'),
(6, 2, 'Nasi Jamblang Pelabuhan Hj. Sumarni', 'Jl. Yos Sudarso No. 1, Panjunan', 'Lemahwungkuk', -6.7145120, 108.5698450, '06.00 - 16.00 WIB', '0852-2411-7721'),
(7, 3, 'Tahu Gejrot Kanoman', 'Jl. Kanoman No. 15, Lemahwungkuk', 'Lemahwungkuk', -6.7219340, 108.5664120, '09.00 - 17.00 WIB', '0813-9512-3301'),
(8, 3, 'Tahu Gejrot Mang Bandi', 'Jl. Tentara Pelajar No. 48, Pekiringan', 'Kesambi', -6.7204150, 108.5532190, '10.00 - 18.00 WIB', '0877-2901-4412'),
(9, 4, 'Docang Ibu Kapsah', 'Jl. Siliwangi No. 77, Kejaksan', 'Kejaksan', -6.7112450, 108.5579100, '05.30 - 11.00 WIB', '0815-6412-9087'),
(10, 4, 'Docang Pa Kumis', 'Jl. Tentara Pelajar No. 12, Kejaksan', 'Kejaksan', -6.7191020, 108.5541200, '06.00 - 11.30 WIB', '0821-1890-5543'),
(11, 5, 'Mie Koclok Panjunan', 'Jl. Pekarungan No. 104, Panjunan', 'Lemahwungkuk', -6.7178450, 108.5673120, '15.00 - 22.00 WIB', '0812-2145-6678'),
(12, 5, 'Mie Koclok Jatimerta', 'Jl. Evakuasi No. 18, Karyamulya', 'Kesambi', -6.7351200, 108.5458900, '11.00 - 21.00 WIB', '0853-2019-8832'),
(13, 6, 'Sega Lengko H. Barno', 'Jl. Pagongan No. 15B, Pekalangan', 'Pekalipan', -6.7224100, 108.5612450, '06.30 - 21.00 WIB', '0231-208106'),
(14, 6, 'Nasi Lengko Ibu Sadi', 'Jl. Pagongan No. 15A, Pekalangan', 'Pekalipan', -6.7223500, 108.5611900, '07.00 - 20.00 WIB', '0813-2456-7811'),
(15, 7, 'Pusat Kerupuk Melarat Plered', 'Jl. Raya Otto Iskandardinata No. 12, Weru', 'Weru', -6.7061200, 108.5048900, '08.00 - 18.00 WIB', '0231-321450'),
(16, 8, 'Rujak Kangkung Bahagia', 'Jl. Bahagia No. 63, Panjunan', 'Lemahwungkuk', -6.7189200, 108.5658900, '10.00 - 17.00 WIB', '0819-4623-1109'),
(17, 9, 'Sate Kalong Kesambi', 'Jl. Kesambi Raya No. 82, Kesambi', 'Kesambi', -6.7284100, 108.5518900, '16.30 - 23.00 WIB', '0852-9501-3345'),
(18, 10, 'Pedesan Entog Mas Nana', 'Jl. Fatahillah No. 45, Watubelah', 'Sumber', -6.7489200, 108.4981200, '10.00 - 21.00 WIB', '0812-2389-7761'),
(19, 11, 'Kue Tapel Mba Lena', 'Jl. Karanggetas No. 42, Pekalangan', 'Pekalipan', -6.7195100, 108.5628900, '08.00 - 16.00 WIB', '0878-2910-5567'),
(20, 12, 'Sentra Kue Gapit Ibu Tini', 'Jl. Tuparev No. 54, Sutawinangun', 'Kedawung', -6.7104500, 108.5389100, '08.00 - 20.00 WIB', '0231-245912'),
(21, 13, 'Nasi Bogana Keraton Kasepuhan', 'Jl. Kasepuhan No. 43, Kesepuhan', 'Lemahwungkuk', -6.7261200, 108.5704100, '08.00 - 17.00 WIB', '0813-1289-4430'),
(22, 14, 'Bubur Sop Ayam Mang Kapi', 'Jl. Tentara Pelajar No. 56, Pekiringan', 'Kesambi', -6.7208900, 108.5529800, '16.00 - 23.30 WIB', '0852-2488-9102'),
(23, 15, 'Toko Oleh-Oleh Pangestu', 'Jl. Sukalila Selatan No. 49, Pekalangan', 'Pekalipan', -6.7165400, 108.5587600, '07.30 - 21.00 WIB', '0231-203491'),
(24, 16, 'Empal Asem Mang Darma', 'Jl. Pangeran Diponegoro No. 23, Kesenden', 'Kejaksan', -6.7068900, 108.5561200, '08.00 - 20.00 WIB', '0231-209874'),
(25, 19, 'Es Cuwing Mang Udin', 'Jl. Pekalipan No. 89, Pekalipan', 'Pekalipan', -6.7238900, 108.5634100, '10.00 - 16.30 WIB', '0896-5412-7789');
