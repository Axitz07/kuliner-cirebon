<?php
declare(strict_types=1);

/*
 * Salin .env.example menjadi .env pada server, lalu isi kredensial MySQL.
 * File .env tidak ikut Git agar password hosting tidak bocor.
 */
function env_value(string $name, string $default = ''): string {
    static $values = null;
    if ($values === null) {
        $values = [];
        $envFile = __DIR__ . '/../.env';
        if (is_file($envFile)) {
            foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
                if (!str_starts_with(trim($line), '#') && str_contains($line, '=')) {
                    [$key, $value] = explode('=', $line, 2);
                    $values[trim($key)] = trim($value);
                }
            }
        }
    }
    return getenv($name) ?: ($values[$name] ?? $default);
}

function db(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $pdo = new PDO(
        'mysql:host=' . env_value('DB_HOST', '127.0.0.1') . ';dbname=' . env_value('DB_NAME', 'db_rasa_nusantara') . ';charset=utf8mb4',
        env_value('DB_USER', 'root'),
        env_value('DB_PASS'),
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
    );
    return $pdo;
}
