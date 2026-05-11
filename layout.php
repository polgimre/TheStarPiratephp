
<!doctype html>
<html lang="hu">
<head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title><?= $title ?? 'Login demo' ?></title>
        <link rel="stylesheet" href="output.css">
        <script src="https://cdn.jsdelivr.net/npm/@tailwindplus/elements@1" type="module"></script>


<style>
body { min-height: 100dvh; }
</style>
</head>
<body class="bg-slate-100 min-h-screen">
<main class="mx-auto w-full max-w-md px-4 py-6">
<?= $content ?? '' ?>
</main>
</body>
</html>