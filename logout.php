<?php

session_start();

//opcionális: csak POST-ról engedjük
if($_SERVER['REQUEST_METHOD'] === 'POST'){
    $_SESSION = [];
    session_destroy();
    
}

header('Location: index.php');
exit;