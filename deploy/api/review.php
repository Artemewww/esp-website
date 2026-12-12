<?php
/**
 * Правки по сайту, презентации и письму — для встреч с заказчиком.
 * Всё закрыто паролем: без входа API ничего не отдаёт.
 *
 *   GET    /api/review/session          — вошли ли
 *   POST   /api/review/session          — вход {password}
 *   DELETE /api/review/session          — выход
 *   GET    /api/review/notes[?page=/x]  — правки (страницы или все)
 *   POST   /api/review/notes            — новая правка (JSON)
 *   PATCH  /api/review/notes/{id}       — изменить текст, статус, ссылки
 *   DELETE /api/review/notes/{id}       — удалить
 *   POST   /api/review/upload/{id}      — прикрепить файлы (multipart files[])
 *   GET    /api/review/file/{name}      — вложение
 *   GET    /api/review/asset/{path}     — материалы встречи (презентация, письмо)
 *
 * Правки и вложения лежат ВНЕ корня сайта (~/esp-content/review): новая
 * выкладка их не трогает. Материалы встречи — в api/_review (закрыто .htaccess).
 */
declare(strict_types=1);

// Пароль для встреч. Сменить: php -r "echo password_hash('новый', PASSWORD_DEFAULT);"
const REVIEW_HASH = '$2y$12$MrEyRrZQyhTCpvpWl8zehuSJICdQq5FymkQttWHCzuV2QVGwiprAK';
const SESSION_TTL = 14 * 24 * 60 * 60;
const MAX_UPLOAD = 200 * 1024 * 1024;
const ALLOWED_EXT = '/\.(jpe?g|png|webp|gif|heic|svg|mp4|webm|mov|m4v|pdf|docx?|xlsx?|pptx?|txt|zip)$/i';

$ROOT = rtrim((string) ($_SERVER['DOCUMENT_ROOT'] ?? __DIR__ . '/..'), '/');
$BASE = getenv('ESP_REVIEW_DIR') ?: (getenv('ESP_CONTENT_DIR') ?: dirname($ROOT) . '/esp-content') . '/review';
$NOTES = $BASE . '/notes.json';
$FILES = $BASE . '/files';
$ASSETS = __DIR__ . '/_review';

function respond($data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(int $code, string $message): void
{
    respond(['error' => $message], $code);
}

function body(): array
{
    $d = json_decode((string) file_get_contents('php://input'), true);
    return is_array($d) ? $d : [];
}

function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    session_name('esp_review');
    session_set_cookie_params([
        'lifetime' => SESSION_TTL,
        'path' => '/',
        'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    ini_set('session.gc_maxlifetime', (string) SESSION_TTL);
    session_start();
}

function authed(): bool
{
    if (empty($_COOKIE['esp_review'])) return false;
    start_session();
    return !empty($_SESSION['rv_until']) && $_SESSION['rv_until'] > time();
}

function need_auth(): void
{
    if (!authed()) fail(401, 'Нужно войти');
}

/** Чтение и запись правок под одной блокировкой файла. */
function with_notes(callable $fn)
{
    global $NOTES;
    $dir = dirname($NOTES);
    if (!is_dir($dir) && !mkdir($dir, 0750, true)) fail(500, 'Нет папки для правок');
    $fh = fopen($NOTES, 'c+');
    if (!$fh) fail(500, 'Не открыть файл правок');
    flock($fh, LOCK_EX);
    $raw = stream_get_contents($fh);
    $notes = json_decode($raw ?: '[]', true);
    if (!is_array($notes)) $notes = [];
    [$notes2, $out] = $fn($notes);
    if ($notes2 !== null) {
        // Резервная копия перед каждой записью — правки нельзя потерять.
        if ($raw) @file_put_contents(dirname($NOTES) . '/notes.bak.json', $raw);
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode(array_values($notes2), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT));
        fflush($fh);
    }
    flock($fh, LOCK_UN);
    fclose($fh);
    return $out;
}

function clean_str($v, int $max): string
{
    return mb_substr(trim((string) $v), 0, $max);
}

function clean_note(array $in, array $base = []): array
{
    $n = $base;
    foreach (['page' => 300, 'title' => 300, 'version' => 40, 'sel' => 1000, 'snippet' => 300, 'author' => 80, 'text' => 20000] as $k => $max) {
        if (array_key_exists($k, $in)) $n[$k] = clean_str($in[$k], $max);
    }
    foreach (['rx', 'ry', 'px', 'py'] as $k) {
        if (array_key_exists($k, $in) && is_numeric($in[$k])) $n[$k] = round((float) $in[$k], 5);
    }
    if (array_key_exists('vw', $in) && is_numeric($in['vw'])) $n['vw'] = (int) $in['vw'];
    if (array_key_exists('status', $in)) $n['status'] = $in['status'] === 'done' ? 'done' : 'open';
    if (array_key_exists('links', $in) && is_array($in['links'])) {
        $n['links'] = array_values(array_filter(array_map(fn ($l) => clean_str($l, 1000), array_slice($in['links'], 0, 20)), fn ($l) => preg_match('#^https?://#i', $l)));
    }
    if (array_key_exists('video', $in)) {
        $v = $in['video'];
        $n['video'] = is_array($v) && isset($v['t']) ? ['src' => clean_str($v['src'] ?? '', 500), 't' => round((float) $v['t'], 2)] : null;
    }
    return $n;
}

function send_file(string $path): void
{
    if (!is_file($path)) fail(404, 'Нет файла');
    $types = ['webp' => 'image/webp', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'gif' => 'image/gif',
        'svg' => 'image/svg+xml', 'mp4' => 'video/mp4', 'webm' => 'video/webm', 'mov' => 'video/quicktime', 'm4v' => 'video/mp4',
        'pdf' => 'application/pdf', 'html' => 'text/html; charset=utf-8', 'heic' => 'image/heic'];
    $ext = strtolower(pathinfo($path, PATHINFO_EXTENSION));
    header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
    header('Cache-Control: private, max-age=3600');
    header('X-Content-Type-Options: nosniff');
    header('X-Robots-Tag: noindex, nofollow');
    if (!isset($types[$ext])) header('Content-Disposition: attachment; filename="' . basename($path) . '"');
    header('Content-Length: ' . filesize($path));
    readfile($path);
    exit;
}

/* ---------- маршруты ---------- */

$route = trim((string) ($_GET['route'] ?? ''), '/');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$parts = $route === '' ? [] : explode('/', $route);
$head = $parts[0] ?? '';

if ($head === 'session') {
    if ($method === 'GET') respond(['authed' => authed()]);
    if ($method === 'POST') {
        $pw = (string) (body()['password'] ?? '');
        if ($pw === '' || !password_verify($pw, REVIEW_HASH)) {
            sleep(1);
            fail(403, 'Неверный пароль');
        }
        start_session();
        session_regenerate_id(true);
        $_SESSION['rv_until'] = time() + SESSION_TTL;
        respond(['authed' => true]);
    }
    if ($method === 'DELETE') {
        start_session();
        $_SESSION = [];
        session_destroy();
        respond(['authed' => false]);
    }
}

need_auth();

if ($head === 'notes') {
    $id = $parts[1] ?? '';
    if ($method === 'GET' && $id === '') {
        $page = (string) ($_GET['page'] ?? '');
        $all = with_notes(fn ($n) => [null, $n]);
        if ($page !== '') $all = array_values(array_filter($all, fn ($x) => ($x['page'] ?? '') === $page));
        respond($all);
    }
    if ($method === 'POST' && $id === '') {
        $note = clean_note(body(), ['status' => 'open', 'links' => [], 'files' => [], 'video' => null]);
        if (empty($note['page'])) fail(400, 'Нет страницы');
        $note['id'] = bin2hex(random_bytes(6));
        $note['created'] = date('c');
        $note['updated'] = $note['created'];
        with_notes(function ($n) use ($note) { $n[] = $note; return [$n, null]; });
        respond($note, 201);
    }
    if (!preg_match('/^[a-f0-9]{12}$/', $id)) fail(404, 'Нет правки');
    if ($method === 'PATCH') {
        $in = body();
        $out = with_notes(function ($n) use ($id, $in) {
            foreach ($n as $i => $x) if (($x['id'] ?? '') === $id) {
                $n[$i] = clean_note($in, $x);
                if (isset($in['removeFile'])) $n[$i]['files'] = array_values(array_filter($x['files'] ?? [], fn ($f) => $f['name'] !== $in['removeFile']));
                $n[$i]['updated'] = date('c');
                return [$n, $n[$i]];
            }
            return [null, null];
        });
        if (!$out) fail(404, 'Нет правки');
        respond($out);
    }
    if ($method === 'DELETE') {
        // Удалённое не стирается насовсем: уходит в корзину рядом.
        $out = with_notes(function ($n) use ($id) {
            foreach ($n as $i => $x) if (($x['id'] ?? '') === $id) {
                global $BASE;
                $trash = json_decode((string) @file_get_contents($BASE . '/trash.json'), true) ?: [];
                $x['deleted'] = date('c');
                $trash[] = $x;
                file_put_contents($BASE . '/trash.json', json_encode($trash, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
                unset($n[$i]);
                return [$n, true];
            }
            return [null, false];
        });
        respond(['ok' => $out]);
    }
}

if ($head === 'upload' && $method === 'POST') {
    $id = $parts[1] ?? '';
    if (!preg_match('/^[a-f0-9]{12}$/', $id)) fail(404, 'Нет правки');
    if (!is_dir($FILES) && !mkdir($FILES, 0750, true)) fail(500, 'Нет папки для файлов');
    $f = $_FILES['files'] ?? null;
    if (!$f) fail(400, 'Нет файлов');
    $saved = [];
    $count = is_array($f['name']) ? count($f['name']) : 0;
    for ($i = 0; $i < $count; $i++) {
        if ($f['error'][$i] !== UPLOAD_ERR_OK || $f['size'][$i] > MAX_UPLOAD) continue;
        $orig = basename((string) $f['name'][$i]);
        if (!preg_match(ALLOWED_EXT, $orig)) continue;
        $ext = strtolower(pathinfo($orig, PATHINFO_EXTENSION));
        $name = $id . '-' . bin2hex(random_bytes(4)) . '.' . $ext;
        if (move_uploaded_file($f['tmp_name'][$i], $FILES . '/' . $name)) {
            $saved[] = ['name' => $name, 'orig' => mb_substr($orig, 0, 200), 'type' => (string) $f['type'][$i], 'url' => '/api/review/file/' . $name];
        }
    }
    $out = with_notes(function ($n) use ($id, $saved) {
        foreach ($n as $i => $x) if (($x['id'] ?? '') === $id) {
            $n[$i]['files'] = array_merge($x['files'] ?? [], $saved);
            $n[$i]['updated'] = date('c');
            return [$n, $n[$i]];
        }
        return [null, null];
    });
    if (!$out) fail(404, 'Нет правки');
    respond($out);
}

if ($head === 'file' && $method === 'GET') {
    $name = $parts[1] ?? '';
    if (!preg_match('/^[a-f0-9]{12}-[a-f0-9]{8}\.[a-z0-9]{2,5}$/', $name)) fail(404, 'Нет файла');
    send_file($FILES . '/' . $name);
}

if ($head === 'asset' && $method === 'GET') {
    $rel = implode('/', array_slice($parts, 1));
    if ($rel === '' || str_contains($rel, '..') || !preg_match('#^[a-zA-Z0-9_./-]+$#', $rel)) fail(404, 'Нет файла');
    send_file($ASSETS . '/' . $rel);
}

fail(404, 'Нет такого адреса');
