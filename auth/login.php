<?php
declare(strict_types=1);
require_once __DIR__ . '/../app/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: ../index.php'); exit; }
$email = trim((string) ($_POST['email'] ?? ''));
$password = (string) ($_POST['password'] ?? '');
$statement = db()->prepare('SELECT id_pengguna, nama, email, password, role FROM pengguna WHERE email = ? LIMIT 1');
$statement->execute([$email]);
$user = $statement->fetch();
if (!$user || !password_verify($password, $user['password'])) {
    header('Location: ../index.php?error=1'); exit;
}
session_regenerate_id(true);
$_SESSION['user'] = ['id' => (int) $user['id_pengguna'], 'name' => $user['nama'], 'email' => $user['email'], 'role' => $user['role'], 'label' => $user['role'] === 'admin' ? 'Kurator Budaya' : 'Penjelajah Kuliner'];
header('Location: ../dashboard.php');
