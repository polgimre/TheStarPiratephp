<?php

function create_starter_ship(PDO $pdo, int $userId): void
{
    // Hajó létrehozása
    $stmt = $pdo->prepare("
        INSERT INTO ships
        (
            user_id,
            name,
            x,
            y
        )
        VALUES
        (
            ?,
            ?,
            ?,
            ?
        )
    ");

    $stmt->execute([
        $userId,
        'Rustbucket MK1',
        rand(200, 1800),
        rand(200, 1800)
    ]);

    // Nyersanyagok létrehozása
    $stmt = $pdo->prepare("
        INSERT INTO player_resources
        (
            user_id,
            metal,
            fuel,
            supply,
            credits
        )
        VALUES
        (
            ?,
            1000,
            500,
            250,
            1000
        )
    ");

    $stmt->execute([$userId]);
}