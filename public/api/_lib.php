<?php
declare(strict_types=1);

/*
 * Base da API de publicação. Os dados ficam ao lado de public_html, e não
 * dentro, porque cada deploy substitui public_html por inteiro.
 */
const MIN_PASSWORD_LENGTH = 12;
const SESSION_SECONDS = 12 * 60 * 60;
const MAX_LOGIN_FAILURES = 5;
const LOGIN_BLOCK_SECONDS = 15 * 60;

ini_set('display_errors', '0');

set_exception_handler(function (Throwable $error): void {
    error_log('Viva Pane API: ' . $error->getMessage());
    respond(['error' => 'Erro no servidor. Tente de novo em instantes.'], 500);
});

function respond(array $body, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    exit;
}

function data_path(string $name = ''): string
{
    return dirname((string) realpath($_SERVER['DOCUMENT_ROOT'])) . '/viva-pane-data' . ($name === '' ? '' : "/$name");
}

function ensure_dir(string $path): void
{
    if (!is_dir($path) && !mkdir($path, 0700, true) && !is_dir($path)) {
        throw new RuntimeException("Não foi possível criar $path");
    }
}

/** Grava em arquivo temporário e renomeia: ninguém lê um arquivo pela metade. */
function write_file(string $path, string $contents): void
{
    $temp = $path . '.' . bin2hex(random_bytes(6)) . '.tmp';
    if (file_put_contents($temp, $contents) !== strlen($contents) || !rename($temp, $path)) {
        @unlink($temp);
        throw new RuntimeException("Não foi possível gravar $path");
    }
}

/** Executa com exclusividade, para dois pedidos simultâneos não se atropelarem. */
function with_lock(string $name, callable $action): mixed
{
    ensure_dir(data_path());
    $handle = fopen(data_path("$name.lock"), 'c');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        throw new RuntimeException("Não foi possível bloquear $name");
    }
    try {
        return $action();
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
}

/**
 * A senha começa como texto em senha.txt, criado pelo dono na hospedagem.
 * Na primeira leitura ela é trocada pelo hash.
 */
function password_hash_saved(): ?string
{
    $path = data_path('senha.txt');
    $saved = is_file($path) ? (string) file_get_contents($path) : '';
    // O Bloco de Notas do Windows pode pôr uma marca invisível (BOM) no início
    $saved = trim((string) preg_replace('/^\xEF\xBB\xBF/', '', $saved));
    if (password_get_info($saved)['algo'] !== null) {
        return $saved;
    }
    if (mb_strlen($saved) < MIN_PASSWORD_LENGTH) {
        return null;
    }
    $hash = password_hash($saved, PASSWORD_DEFAULT);
    write_file($path, $hash);
    return $hash;
}

function setup_problem(): ?string
{
    return password_hash_saved() === null
        ? 'Crie o arquivo viva-pane-data/senha.txt na hospedagem com uma senha de pelo menos ' . MIN_PASSWORD_LENGTH . ' caracteres.'
        : null;
}

function start_session(): void
{
    ensure_dir(data_path('sessoes'));
    session_save_path(data_path('sessoes'));
    ini_set('session.gc_maxlifetime', (string) SESSION_SECONDS);
    ini_set('session.gc_probability', '1');
    ini_set('session.gc_divisor', '100');
    ini_set('session.use_strict_mode', '1');
    session_name('viva_pane_admin');
    session_set_cookie_params([
        'lifetime' => SESSION_SECONDS,
        'path' => '/api/',
        'secure' => true,
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    session_start();
}

/** Guardar o hash na sessão faz a troca de senha encerrar os outros acessos. */
function log_in(string $hash): void
{
    session_regenerate_id(true);
    $_SESSION = ['hash' => $hash, 'expires' => time() + SESSION_SECONDS];
}

function is_authenticated(): bool
{
    $hash = password_hash_saved();
    return $hash !== null
        && isset($_SESSION['hash'], $_SESSION['expires'])
        && hash_equals($hash, $_SESSION['hash'])
        && $_SESSION['expires'] > time();
}

/** Outro site não consegue enviar este cabeçalho em nome do administrador. */
function require_own_site(): void
{
    if (($_SERVER['HTTP_X_VIVA_PANE'] ?? '') !== '1') {
        respond(['error' => 'Pedido recusado.'], 403);
    }
}

function require_admin(): void
{
    require_own_site();
    $problem = setup_problem();
    if ($problem !== null) {
        respond(['error' => $problem], 503);
    }
    if (!is_authenticated()) {
        respond(['error' => 'Sua sessão expirou. Entre novamente.'], 401);
    }
}

function read_json_body(): array
{
    $body = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($body)) {
        respond(['error' => 'Conteúdo inválido.'], 400);
    }
    return $body;
}

/** Confere a senha e bloqueia o endereço após várias tentativas erradas. */
function check_password(string $password): void
{
    with_lock('tentativas', function () use ($password): void {
        $path = data_path('tentativas.json');
        $attempts = is_file($path) ? (json_decode((string) file_get_contents($path), true) ?: []) : [];
        $attempts = array_filter($attempts, fn($a) => $a['until'] > time());
        $key = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
        $failures = $attempts[$key]['count'] ?? 0;

        if ($failures >= MAX_LOGIN_FAILURES) {
            respond(['error' => 'Muitas tentativas erradas. Aguarde 15 minutos.'], 429);
        }
        if (password_verify($password, (string) password_hash_saved())) {
            unset($attempts[$key]);
            write_file($path, json_encode($attempts, JSON_THROW_ON_ERROR));
            return;
        }
        $attempts[$key] = ['count' => $failures + 1, 'until' => time() + LOGIN_BLOCK_SECONDS];
        write_file($path, json_encode($attempts, JSON_THROW_ON_ERROR));
        respond(['error' => 'Senha incorreta. Tente novamente.'], 401);
    });
}
