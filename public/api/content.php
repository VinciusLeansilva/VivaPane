<?php
declare(strict_types=1);
require __DIR__ . '/_lib.php';

const MAX_CONTENT_BYTES = 1_000_000;
const VERSIONS_KEPT = 20;
const SECTIONS = [
    'business', 'heroImages', 'categories', 'products',
    'specialKits', 'instagramPosts', 'testimonials', 'faqs',
];

function read_published(): array
{
    $path = data_path('conteudo.json');
    return is_file($path)
        ? json_decode((string) file_get_contents($path), true, 512, JSON_THROW_ON_ERROR)
        : ['version' => null, 'content' => null];
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(read_published());
}
if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['error' => 'Método não permitido.'], 405);
}

start_session();
require_admin();

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_CONTENT_BYTES) {
    respond(['error' => 'Conteúdo grande demais.'], 413);
}

$body = read_json_body();
$content = $body['content'] ?? null;
foreach (SECTIONS as $section) {
    if (!is_array($content) || !is_array($content[$section] ?? null)) {
        respond(['error' => "Não publicado: a parte \"$section\" está faltando."], 400);
    }
}
$content = array_intersect_key($content, array_flip(SECTIONS));
if (str_contains(json_encode($content, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR), '"data:')) {
    respond(['error' => 'Não publicado: há fotos que não foram enviadas.'], 400);
}

with_lock('conteudo', function () use ($body, $content): void {
    $current = read_published()['version'];
    if (($body['baseVersion'] ?? null) !== $current) {
        respond([
            'error' => 'Outra versão foi publicada depois que você começou a editar. '
                . 'Exporte um backup, descarte o rascunho e refaça a alteração.',
        ], 409);
    }

    $version = (string) (int) (microtime(true) * 1000);
    $json = json_encode(
        ['version' => $version, 'content' => $content],
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR
    );

    // Histórico para recuperar uma publicação anterior em caso de engano
    ensure_dir(data_path('historico'));
    write_file(data_path("historico/$version.json"), $json);
    write_file(data_path('conteudo.json'), $json);

    $history = glob(data_path('historico/*.json')) ?: [];
    sort($history);
    array_map('unlink', array_slice($history, 0, -VERSIONS_KEPT));

    respond(['version' => $version]);
});
