<?php
declare(strict_types=1);
require __DIR__ . '/_lib.php';

start_session();

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        respond(['setupProblem' => setup_problem(), 'authenticated' => is_authenticated()]);

    case 'POST': // Entrar
        require_own_site();
        $problem = setup_problem();
        if ($problem !== null) {
            respond(['error' => $problem], 503);
        }
        $password = read_json_body()['password'] ?? null;
        check_password(is_string($password) ? $password : '');
        log_in((string) password_hash_saved());
        respond(['ok' => true]);

    case 'PUT': // Trocar a senha
        require_admin();
        $body = read_json_body();
        $current = $body['currentPassword'] ?? null;
        $new = $body['newPassword'] ?? null;
        if (!is_string($new) || mb_strlen(trim($new)) < MIN_PASSWORD_LENGTH || strlen(trim($new)) > 72) {
            respond(['error' => 'A nova senha precisa ter entre ' . MIN_PASSWORD_LENGTH . ' e 72 caracteres.'], 400);
        }
        check_password(is_string($current) ? $current : '');
        $hash = password_hash(trim($new), PASSWORD_DEFAULT);
        write_file(data_path('senha.txt'), $hash);
        log_in($hash);
        respond(['ok' => true]);

    case 'DELETE': // Sair
        require_own_site();
        $_SESSION = [];
        session_destroy();
        respond(['ok' => true]);

    default:
        respond(['error' => 'Método não permitido.'], 405);
}
