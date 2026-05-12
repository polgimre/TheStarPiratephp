<?php
session_start();

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../../core/db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Not logged in'
    ]);
    exit;
}

$userId = (int)$_SESSION['user_id'];

$stmt = $pdo->prepare("
    SELECT id, name, x, y, speed, hull, shield, engine_level, weapon_level, cargo_level
    FROM ships
    WHERE user_id = ?
    LIMIT 1
");

$stmt->execute([$userId]);
$ship = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$ship) {
    $stmt = $pdo->prepare("
        INSERT INTO ships
        (user_id, name, x, y)
        VALUES (?, ?, ?, ?)
    ");

    $stmt->execute([
        $userId,
        'Rustbucket MK1',
        rand(200, 800),
        rand(200, 500)
    ]);

    $shipId = $pdo->lastInsertId();

    $stmt = $pdo->prepare("
        SELECT id, name, x, y, speed, hull, shield, engine_level, weapon_level, cargo_level
        FROM ships
        WHERE id = ?
        LIMIT 1
    ");

    $stmt->execute([$shipId]);
    $ship = $stmt->fetch(PDO::FETCH_ASSOC);
}

echo json_encode([
    'success' => true,
    'ship' => $ship
]);