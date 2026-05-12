<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require __DIR__ . '/core/db.php';

$errors = [];
$success = false;

$name = '';
$email = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name  = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $pass1 = $_POST['password'] ?? '';
    $pass2 = $_POST['password_confirm'] ?? '';

    // 1) Alap validáció
    if ($name === '') {
        $errors[] = 'A név megadása kötelező.';
    } elseif (mb_strlen($name) < 2) {
        $errors[] = 'A név legalább 2 karakter legyen.';
    }

    if ($email === '') {
        $errors[] = 'Az email cím megadása kötelező.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Adj meg egy érvényes email címet.';
    }

    if ($pass1 === '' || $pass2 === '') {
        $errors[] = 'A jelszó és a megerősítése kötelező.';
    } elseif ($pass1 !== $pass2) {
        $errors[] = 'A két jelszó nem egyezik.';
    } elseif (strlen($pass1) < 6) {
        $errors[] = 'A jelszónak legalább 6 karakter hosszúnak kell lennie.';
    }

    // 2) Adatbázis ellenőrzés + mentés
    if (!$errors) {
        try {
            $pdo = db();

            $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
            $stmt->execute([$email]);

            if ($stmt->fetch(PDO::FETCH_ASSOC)) {
                $errors[] = 'Ez az email cím már regisztrálva van.';
            } else {
                $hash = password_hash($pass1, PASSWORD_DEFAULT);

                $stmt = $pdo->prepare('
                    INSERT INTO users (username, email, password_hash)
                    VALUES (?, ?, ?)
                ');
                $stmt->execute([$name, $email, $hash]);

                $success = true;

                // űrlap ürítése
                $name = '';
                $email = '';
            }
        } catch (PDOException $e) {
            $errors[] = 'Adatbázis hiba: ' . $e->getMessage();
        }
    }
}
?>
<!doctype html>
<html lang="hu">
<head>
    <?php include('views/meta.php'); ?>
</head>
<body class="bg-slate-50 min-h-screen">
    <div class="fixed inset-x-0 top-0 z-20 shadow-sm backdrop-blur-sm">
            <?php include('views/top.php'); ?>
    </div>

    <main class="mx-auto w-full max-w-md px-4 py-24">
        <div class="overflow-hidden rounded-3xl p-8 shadow-xl ring-1 ring-slate-200 menubg">
            <div class="mb-6 flex items-center gap-3">
                <img class="h-16 w-auto object-contain" src="imgs/headlogo_transparent_webdesign.png" alt="Logo">
                <h1 class="text-2xl font-semibold">Új felhasználó regisztrálása</h1>
            </div>

            <?php if ($success): ?>
                <div class="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
                    Regisztráció sikeres! Most már bejelentkezhetsz.
                </div>
            <?php endif; ?>

            <?php if (!empty($errors)): ?>
                <div class="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <ul class="list-disc space-y-1 pl-5">
                        <?php foreach ($errors as $error): ?>
                            <li><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>

            <form method="post" action="register.php">
                <div class="mb-4">
                    <label for="name" class="block text-sm font-medium mb-2">Név</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value="<?= htmlspecialchars($name, ENT_QUOTES, 'UTF-8') ?>"
                        required
                        class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                </div>

                <div class="mb-4">
                    <label for="email" class="block text-sm font-medium mb-2">E-mail cím</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value="<?= htmlspecialchars($email, ENT_QUOTES, 'UTF-8') ?>"
                        required
                        class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                </div>

                <div class="mb-4">
                    <label for="password" class="block text-sm font-medium mb-2">Jelszó</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        required
                        class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                </div>

                <div class="mb-6">
                    <label for="password_confirm" class="block text-sm font-medium mb-2">Jelszó megerősítése</label>
                    <input
                        type="password"
                        id="password_confirm"
                        name="password_confirm"
                        required
                        class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                </div>

                <button
                    type="submit"
                    class="inline-flex w-full justify-center rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    Regisztráció
                </button>
            </form>
        </div>
    </main>
</body>
</html>