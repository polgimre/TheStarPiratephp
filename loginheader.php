<div class="bg-white border-y border-slate-200 py-4">
  <nav class="mx-auto flex max-w-6xl flex-wrap items-center justify-end gap-3 px-4 sm:px-6">
    <?php if (isset($_SESSION['user_id'])): ?>
      <a href="profile.php" class="text-sm font-medium text-slate-700 hover:text-slate-900"><?= htmlspecialchars($_SESSION['user_email'] ?? 'Profile', ENT_QUOTES, 'UTF-8') ?></a>
      <form action="logout.php" method="post" class="inline">
        <button type="submit" class="inline-flex items-center rounded-full border border-red-300 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100">Logout</button>
      </form>
    <?php else: ?>
      <a href="login.php" class="text-sm font-medium text-slate-700 hover:text-slate-900">Login</a>
      <a href="register.php" class="rounded-full bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700">Register</a>
    <?php endif; ?>
  </nav>
</div>


