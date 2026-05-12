<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require __DIR__ . '/core/db.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    $pdo = db();
    $stmt = $pdo->prepare('SELECT id, email, password_hash FROM users WHERE email = ?');
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password_hash'])) {
        $_SESSION['user_id'] = (int)$user['id'];
        header('Location: game/index.php');
        exit;
    } else {
        $error = 'Hibás email vagy jelszó.';
    }
}
?>
<!doctype html>
<html lang="en">

<body class="min-h-screen">
<div>
    <img src="imgs/headlogo.png" alt="The StarPirate" class="justify-center mx-auto mt-10 p-10">
</div>
    <main class="mx-auto w-full max-w-md px-4 py-24">
        <div class="rounded-3xl p-8 shadow-xl ring-1 ring-slate-200 menubg">
            <h1 class="mb-6 text-3xl font-semibold">Login</h1>

            <?php if (!empty($error)): ?>
                <div class="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?>
                </div>
            <?php endif; ?>

            <form method="post" action="login.php">
                <div class="mb-4">
                    <label for="email" class="block text-sm font-medium text-zinc-100 mb-2">Email address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value="<?= htmlspecialchars($_POST['email'] ?? '', ENT_QUOTES, 'UTF-8') ?>"
                        required
                        class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                </div>

                <div class="mb-6">
                    <label for="password" class="block text-sm font-medium text-zinc-100 mb-2">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        required
                        class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                </div>

                <button type="submit" class="inline-flex w-full justify-center rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    Log in
                </button>
            </form>
        </div>
    </main>
</body>
</html>