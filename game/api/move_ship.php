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

$input = json_decode(file_get_contents('php://input'), true);

$x = isset($input['x']) ? (int)$input['x'] : null;
$y = isset($input['y']) ? (int)$input['y'] : null;

if ($x === null || $y === null) {
    echo json_encode([
        'success' => false,
        'message' => 'Missing coordinates'
    ]);
    exit;
}

$userId = (int)$_SESSION['user_id'];

$stmt = db()->prepare("
    UPDATE ships
    SET x = ?, y = ?
    WHERE user_id = ?
    LIMIT 1
");

$stmt->execute([$x, $y, $userId]);

echo json_encode([
    'success' => true,
    'x' => $x,
    'y' => $y
]);