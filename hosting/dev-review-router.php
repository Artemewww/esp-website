<?php
// Локальная проверка режима правок: php -S 127.0.0.1:3191 hosting/dev-review-router.php
// Повторяет правило .htaccess: /api/review/... → api/review.php?route=...
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('#^/api/review(?:/(.*))?$#', $uri, $m)) {
    $_GET['route'] = $m[1] ?? '';
    $_SERVER['DOCUMENT_ROOT'] = sys_get_temp_dir() . '/esp-review-dev/site';
    @mkdir($_SERVER['DOCUMENT_ROOT'], 0777, true);
    putenv('ESP_REVIEW_DIR=' . sys_get_temp_dir() . '/esp-review-dev/review');
    // В деплое материалы лежат в api/_review; локально — в hosting/review.
    if (!is_link(__DIR__ . '/api/_review')) @symlink(__DIR__ . '/review', __DIR__ . '/api/_review');
    require __DIR__ . '/api/review.php';
    return true;
}
http_response_code(404);
