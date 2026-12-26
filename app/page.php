<?php
declare(strict_types=1);
require_once __DIR__ . '/bootstrap.php';

function render_existing_page(string $file, array $user): void {
    ob_start();
    require __DIR__ . '/../' . $file;
    $html = ob_get_clean();
    $session = json_encode($user, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $script = "<script>window.RASA_PHP_MODE=true;window.RASA_SESSION={$session};</script>";
    echo str_replace('</head>', $script . '</head>', $html);
}
