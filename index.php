<?php
declare(strict_types=1);
require_once __DIR__ . '/app/bootstrap.php';
if (current_user()) { header('Location: dashboard.php'); exit; }
$hasError = isset($_GET['error']);
?>
<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Login — Katalog Kuliner Cirebon</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="assets/css/style.css"></head>
<body class="login-body"><div class="login-container"><div class="login-left"><div class="welcome-content"><div class="login-logo-wrap"><img src="assets/images/logo-boled-great.jpeg" alt="Logo Boled Great" class="login-logo-img"><div class="login-logo-text"><span class="login-brand-main">Rasa Nusantara</span><span class="login-brand-sub">Katalog Kuliner Cirebon</span></div></div><h1 class="login-heading">Sistem Informasi<br><span>Kuliner Cirebon</span></h1></div></div>
<div class="login-right"><div class="login-box"><div class="logo-section"><h2>Selamat datang</h2><p>Masuk untuk menjelajahi ensiklopedia kuliner</p></div><?php if ($hasError): ?><p class="login-error" role="alert">Email atau password belum cocok.</p><?php endif; ?>
<form class="login-form" method="post" action="auth/login.php"><div class="form-group"><label for="email">Email</label><div class="input-wrapper"><input type="email" id="email" name="email" placeholder="Masukkan email" required autocomplete="email"></div></div><div class="form-group"><label for="password">Password</label><div class="input-wrapper"><input type="password" id="password" name="password" placeholder="Masukkan password" required autocomplete="current-password"></div></div><button type="submit" class="btn-login">Masuk ke Dashboard</button></form></div></div></div></body></html>
