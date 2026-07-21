<?php
// api.php — Tax Trail MySQL bridge
// Place this file in the same folder as index.html (inside htdocs)

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Pre-flight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }

// ── DB config ────────────────────────────────────────────────────────────────
define('DB_HOST', 'localhost');
define('DB_NAME', 'tax-trail1');
define('DB_USER', 'root');
define('DB_PASS', '');          // default XAMPP password is empty

// ── Connect ───────────────────────────────────────────────────────────────────
try {
    $pdo = new PDO(
        'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
         PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
    );
} catch (PDOException $e) {
    out(false, [], 'DB connection failed: ' . $e->getMessage()); exit;
}

// ── Route ─────────────────────────────────────────────────────────────────────
$input  = [];
$action = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw    = file_get_contents('php://input');
    $input  = json_decode($raw, true) ?? [];
    $action = trim($input['action'] ?? '');
} else {
    $action = trim($_GET['action'] ?? '');
}

switch ($action) {
    case 'register':   doRegister($pdo, $input);   break;
    case 'login':      doLogin($pdo, $input);       break;
    case 'save_state': doSaveState($pdo, $input);   break;
    case 'leaderboard':doLeaderboard($pdo);         break;
    case 'log_event':  doLogEvent($pdo, $input);    break;
    case 'ping':       out(true, ['status' => 'ok']); break;
    default:           out(false, [], 'Unknown action: ' . htmlspecialchars($action));
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function out(bool $ok, array $data = [], string $err = ''): void {
    echo json_encode(['success' => $ok, 'data' => $data, 'error' => $err]);
    exit;
}

function requireFields(array $input, array $fields): void {
    foreach ($fields as $f) {
        if (!isset($input[$f]) || $input[$f] === '') {
            out(false, [], "Missing field: $f");
        }
    }
}

/** Return player row + resources as a unified array */
function fetchPlayerState(PDO $pdo, int $pid): array {
    $stmt = $pdo->prepare('
        SELECT p.*, r.role_key, r.role_name
        FROM players p
        LEFT JOIN roles r ON p.role_id = r.role_id
        WHERE p.player_id = ?');
    $stmt->execute([$pid]);
    $player = $stmt->fetch();
    if (!$player) return [];

    // resources → JS object shape
    $rs = $pdo->prepare('SELECT resource_key, quantity FROM resources WHERE player_id = ?');
    $rs->execute([$pid]);
    $resources = [];
    foreach ($rs->fetchAll() as $row) {
        $resources[$row['resource_key']] = (int)$row['quantity'];
    }
    $player['resources'] = $resources;
    unset($player['password']); // never send hash to client
    return $player;
}

// ── Actions ───────────────────────────────────────────────────────────────────

/** Register a new player */
function doRegister(PDO $pdo, array $in): void {
    requireFields($in, ['username', 'password']);
    $username = trim($in['username']);
    $password = $in['password'];

    if (strlen($username) < 2 || strlen($username) > 50)
        out(false, [], 'Username must be 2–50 characters.');
    if (strlen($password) < 4)
        out(false, [], 'Password must be at least 4 characters.');

    // Check duplicate
    $chk = $pdo->prepare('SELECT player_id FROM players WHERE username = ?');
    $chk->execute([$username]);
    if ($chk->fetch()) out(false, [], 'Username already taken.');

    $hash = password_hash($password, PASSWORD_BCRYPT);
    $ins  = $pdo->prepare('INSERT INTO players (username, password) VALUES (?, ?)');
    $ins->execute([$username, $hash]);
    $pid  = (int)$pdo->lastInsertId();

    out(true, fetchPlayerState($pdo, $pid));
}

/** Login an existing player */
function doLogin(PDO $pdo, array $in): void {
    requireFields($in, ['username', 'password']);
    $username = trim($in['username']);

    $stmt = $pdo->prepare('SELECT * FROM players WHERE username = ?');
    $stmt->execute([$username]);
    $player = $stmt->fetch();

    if (!$player || !password_verify($in['password'], $player['password']))
        out(false, [], 'Incorrect username or password.');

    out(true, fetchPlayerState($pdo, (int)$player['player_id']));
}

/** Save full game state */
function doSaveState(PDO $pdo, array $in): void {
    requireFields($in, ['player_id', 'username']);
    $pid = (int)$in['player_id'];

    // Verify player exists
    $chk = $pdo->prepare('SELECT player_id FROM players WHERE player_id = ? AND username = ?');
    $chk->execute([$pid, $in['username']]);
    if (!$chk->fetch()) out(false, [], 'Player not found or username mismatch.');

    // Resolve role_id from role_key
    $role_id = null;
    if (!empty($in['role_key'])) {
        $rs = $pdo->prepare('SELECT role_id FROM roles WHERE role_key = ?');
        $rs->execute([$in['role_key']]);
        $row = $rs->fetch();
        if ($row) $role_id = (int)$row['role_id'];
    }

    $badges = is_array($in['badges'] ?? null)
        ? implode(',', $in['badges'])
        : ($in['badges'] ?? '');

    $visited = is_array($in['visited_cities'] ?? null)
        ? implode(',', $in['visited_cities'])
        : ($in['visited_cities'] ?? '');

    $upd = $pdo->prepare('
        UPDATE players SET
            role_id           = ?,
            kwacha            = ?,
            wellbeing         = ?,
            fund              = ?,
            debt              = ?,
            level             = ?,
            chapter           = ?,
            city_ev_idx       = ?,
            current_event_id  = ?,
            visited_cities    = ?,
            badges            = ?,
            total_tax_paid    = ?,
            game_completed    = ?,
            final_fund        = ?
        WHERE player_id = ?');
    $upd->execute([
        $role_id,
        (float)($in['kwacha']         ?? 0),
        (int)  ($in['wellbeing']      ?? 100),
        (float)($in['fund']           ?? 50),
        (float)($in['debt']           ?? 0),
        (int)  ($in['level']          ?? 1),
        (int)  ($in['chapter']        ?? 0),
        (int)  ($in['city_ev_idx']    ?? 0),
        $in['current_event_id'] ?? null,
        $visited !== '' ? $visited : null,
        $badges,
        (float)($in['total_tax_paid'] ?? 0),
        (int)  ($in['game_completed'] ?? 0),
        isset($in['final_fund']) ? (float)$in['final_fund'] : null,
        $pid,
    ]);

    // Upsert resources
    if (!empty($in['resources']) && is_array($in['resources'])) {
        // Load display labels from roles (passed from client)
        $resLabels = is_array($in['res_labels'] ?? null) ? $in['res_labels'] : [];

        foreach ($in['resources'] as $key => $qty) {
            $label = $resLabels[$key] ?? $key;
            $upsert = $pdo->prepare('
                INSERT INTO resources (player_id, resource_key, resource_name, quantity)
                VALUES (?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE resource_name = VALUES(resource_name), quantity = VALUES(quantity)');
            $upsert->execute([$pid, $key, $label, (int)$qty]);
        }
    }

    out(true, ['saved' => true]);
}

/** Top 10 players by fund score */
function doLeaderboard(PDO $pdo): void {
    $stmt = $pdo->query('
        SELECT p.username, p.fund, p.chapter, p.game_completed, r.role_name
        FROM players p
        LEFT JOIN roles r ON p.role_id = r.role_id
        ORDER BY p.fund DESC, p.chapter DESC
        LIMIT 10');
    $rows = $stmt->fetchAll();
    $board = array_map(fn($r) => [
        'name'      => $r['username'],
        'score'     => (int)round((float)$r['fund']),
        'role'      => $r['role_name'] ?? '',
        'chapter'   => (int)$r['chapter'],
        'completed' => (bool)$r['game_completed'],
    ], $rows);
    out(true, ['leaderboard' => $board]);
}

/** Log a single event choice */
function doLogEvent(PDO $pdo, array $in): void {
    requireFields($in, ['player_id']);
    $pid = (int)$in['player_id'];

    // events_log
    $ins = $pdo->prepare('
        INSERT INTO events_log
            (player_id, city, event_title, choice_key, fund_delta, kwacha_delta, good_choice)
        VALUES (?, ?, ?, ?, ?, ?, ?)');
    $ins->execute([
        $pid,
        $in['city']         ?? '',
        $in['event_title']  ?? '',
        $in['choice_key']   ?? '',
        (float)($in['fund_delta']   ?? 0),
        (float)($in['kwacha_delta'] ?? 0),
        (int)  ($in['good_choice']  ?? 0),
    ]);

    // transactions log
    $amount = (float)($in['kwacha_delta'] ?? 0);
    if ($amount != 0) {
        $type = $amount > 0 ? 'earn' : ($in['good_choice'] ? 'pay' : 'penalty');
        $tx = $pdo->prepare('
            INSERT INTO transactions
                (player_id, type, item, amount, city, choice_key, good_choice)
            VALUES (?, ?, ?, ?, ?, ?, ?)');
        $tx->execute([
            $pid, $type,
            $in['event_title'] ?? '',
            abs($amount),
            $in['city']       ?? '',
            $in['choice_key'] ?? '',
            (int)($in['good_choice'] ?? 0),
        ]);
    }

    out(true, ['logged' => true]);
}
