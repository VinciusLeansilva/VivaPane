<?php
declare(strict_types=1);
require __DIR__ . '/_lib.php';

const MAX_IMAGE_BYTES = 4_000_000;
const EXTENSIONS = ['image/webp' => 'webp', 'image/jpeg' => 'jpg', 'image/png' => 'png'];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'Método não permitido.'], 405);
}
start_session();
require_admin();

$bytes = (string) file_get_contents('php://input', false, null, 0, MAX_IMAGE_BYTES + 1);
if (strlen($bytes) > MAX_IMAGE_BYTES) {
    respond(['error' => 'Foto grande demais.'], 413);
}

// O formato vem do conteúdo do arquivo, não do que o navegador declara
$info = $bytes === '' ? false : @getimagesizefromstring($bytes);
$extension = $info === false ? null : (EXTENSIONS[$info['mime']] ?? null);
if ($extension === null) {
    respond(['error' => 'Formato não aceito. Use JPG, PNG ou WebP.'], 415);
}

// Nome pelo conteúdo: enviar a mesma foto de novo não ocupa mais espaço
$name = substr(hash('sha256', $bytes), 0, 32) . '.' . $extension;
ensure_dir(data_path('fotos'));
if (!is_file(data_path("fotos/$name"))) {
    write_file(data_path("fotos/$name"), $bytes);
}
respond(['url' => "/api/foto.php?f=$name"]);
