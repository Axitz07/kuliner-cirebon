<?php
declare(strict_types=1);
require_once __DIR__ . '/../app/bootstrap.php';
require_login();
header('Content-Type: application/json; charset=utf-8');

$query = 'SELECT k.id_kuliner, k.nama_kuliner, k.deskripsi, k.bahan_utama, k.gambar, k.status,
                 ka.nama_kategori, l.nama_tempat, l.latitude, l.longitude
          FROM kuliner k
          JOIN kategori ka ON ka.id_kategori = k.id_kategori
          LEFT JOIN lokasi_kuliner l ON l.id_kuliner = k.id_kuliner
          WHERE k.status = "aktif" ORDER BY k.id_kuliner, l.id_lokasi';
$rows = db()->query($query)->fetchAll();
$items = [];
foreach ($rows as $row) {
    $id = (int) $row['id_kuliner'];
    if (!isset($items[$id])) {
        $slug = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $row['nama_kuliner']), '-'));
        $items[$id] = ['slug' => $slug, 'name' => $row['nama_kuliner'], 'category' => $row['nama_kategori'],
            'ingredient' => $row['bahan_utama'], 'origin' => 'Cirebon', 'price' => 'Harga di lokasi',
            'status' => ucfirst($row['status']), 'image' => $row['gambar'] ?: 'assets/images/logo-boled-great.jpeg',
            'badge' => $row['nama_kategori'], 'tags' => [$row['nama_kategori']], 'summary' => $row['deskripsi'],
            'history' => $row['deskripsi'], 'highlights' => [], 'ingredients' => array_filter(array_map('trim', explode(',', $row['bahan_utama']))),
            'serving' => '', 'uniques' => [], 'cultureNotes' => '', 'locations' => []];
    }
    if ($row['nama_tempat']) $items[$id]['locations'][] = ['name' => $row['nama_tempat'], 'lat' => (float) $row['latitude'], 'lng' => (float) $row['longitude']];
}
echo json_encode(array_values($items), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
