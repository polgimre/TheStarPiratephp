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

$stmt = db()->prepare("
    SELECT 
        s.id,
        s.user_id,
        s.name,
        s.x,
        s.y,
        u.username
    FROM ships s
    JOIN users u ON u.id = s.user_id
");

$stmt->execute();

echo json_encode([
    'success' => true,
    'ships' => $stmt->fetchAll(PDO::FETCH_ASSOC),
    'current_user_id' => (int)$_SESSION['user_id']
]);