<?php
session_start();
?>
<!doctype html>
<html lang="en">
    <head>
    <?php include('views/meta.php'); ?>
    </head>
  <body class="bg-slate-50 min-h-screen">
    <?php include __DIR__ . '/views/top.php'; ?>

    <main class="mx-auto w-full max-w-md px-4 py-20">
      <div class="overflow-hidden rounded-3xl bg-white/95 p-8 shadow-xl ring-1 ring-slate-200">
        <div class="flex items-center gap-4">
          <img src="imgs/mozamag.png" class="h-16 w-auto object-contain" alt="Mozamag logo">
          <h1 class="text-2xl font-semibold text-slate-900">Profil</h1>
        </div>

        <?php if (isset($_SESSION['user_email'])): ?>
          <p class="mt-6 text-sm text-slate-600">
            Bejelentkezve mint:
            <strong class="font-semibold text-slate-900"><?= htmlspecialchars($_SESSION['user_email'], ENT_QUOTES, 'UTF-8') ?></strong>
          </p>
          <?php include ('loginheader.php'); ?>
        <?php else: ?>
          <p class="mt-6 text-sm text-slate-600">Nem vagy bejelentkezve</p>
          <p class="mt-4">
            <a href="login.php" class="inline-flex items-center rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700">Bejelentkezés</a>
          </p>
        <?php endif; ?>
      </div>
    </main>
  </body>
</html>