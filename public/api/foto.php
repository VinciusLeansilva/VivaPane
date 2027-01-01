<?php
declare(strict_types=1);
require __DIR__ . '/_lib.php';

const TYPES = ['webp' => 'image/webp', 'jpg' => 'image/jpeg', 'png' => 'image/png'];

$name = $_GET['f'] ?? '';
if (!is_string($name) || !preg_match('/\A[0-9a-f]{32}\.(webp|jpg|png)\z/', $name, $match)) {
    respond(['error' => 'Foto não encontrada.'], 404);
}
$path = data_path("fotos/$name");
if (!is_file($path)) {
    respond(['error' => 'Foto não encontrada.'], 404);
}

header('Content-Type: ' . TYPES[$match[1]]);
header('Content-Length: ' . filesize($path));
header('X-Content-Type-Options: nosniff');
header('Cache-Control: public, max-age=31536000, immutable');
readfile($path);
