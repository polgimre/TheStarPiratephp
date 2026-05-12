<?php

session_start();

if (!isset($_SESSION['user_id'])) {
    header('Location: ../login.php');
    exit;
}

?>

<!DOCTYPE html>
<html lang="hu">
<head>
    <meta charset="UTF-8">
    <title>The Starpirate</title>

    <style>
        body {
            margin: 0;
            overflow: hidden;
            background: black;
        }
    </style>
</head>
<body>

<script>
    const USER_ID = <?= (int)$_SESSION['user_id'] ?>;
</script>

<script src="https://cdn.jsdelivr.net/npm/phaser@3/dist/phaser.min.js"></script>

<script src="js/config.js"></script>
<script src="js/api.js"></script>
<script src="js/stars.js"></script>
<script src="js/planets.js"></script>
<script src="js/multiplayer.js"></script>
<script src="js/ships.js"></script>
<script src="js/player.js"></script>
<script src="js/ui.js"></script>
<script src="js/sectors.js"></script>
<script src="js/loading.js"></script>
<script src="js/game.js"></script>

</body>
</html>