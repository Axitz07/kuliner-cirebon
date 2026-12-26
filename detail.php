<?php
declare(strict_types=1);
require_once __DIR__ . '/app/page.php';
render_existing_page('detail.html', require_login());
