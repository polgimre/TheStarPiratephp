<?php
// GateForge Lite - Adatvédelmi tájékoztató
?>
<!DOCTYPE html>
<html lang="hu">
<head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>GateForge</title>
        <link rel="stylesheet" href="output.css">
        <script src="https://cdn.jsdelivr.net/npm/@tailwindplus/elements@1" type="module"></script>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #bebebe;
            color: #ffffff;
            line-height: 1.7;
            margin: 0;
            padding: 0;
        }

        .container {
            max-width: 900px;
            margin: 40px auto;
            padding: 20px;
        }
        .box {
            background: #2a2a2a;
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 20px;
        }
    </style>
</head>
<body>
<div class="flex flex-col min-w-screen">                          
                    <!-- Ez a fejléc -->
    <?php include('views/top.php'); ?>
</div>
<div class="container">

    <h1>Adatvédelmi tájékoztató</h1>

    <div class="box">
        <p>Jelen adatvédelmi tájékoztató ismerteti, hogy a weboldal milyen adatokat gyűjt, hogyan kezeli azokat, valamint milyen jogok illetik meg a felhasználókat.</p>
    </div>

    <div class="box">
        <h2>1. Adatkezelő adatai</h2>
        <p><strong>Név:</strong> Saját céged / neved</p>
        <p><strong>Email:</strong> kapcsolat@email.hu</p>
        <p><strong>Weboldal:</strong> sajatoldal.hu</p>
    </div>

    <div class="box">
        <h2>2. Kezelt adatok köre</h2>
        <p>A weboldal használata során az alábbi adatok kerülhetnek gyűjtésre:</p>
        <p>- IP cím<br>
           - Böngésző típusa<br>
           - Látogatás időpontja<br>
           - Megtekintett oldalak</p>
    </div>

    <div class="box">
        <h2>3. Az adatkezelés célja</h2>
        <p>Az adatok gyűjtésének célja:</p>
        <p>- A weboldal működésének biztosítása<br>
           - Felhasználói élmény javítása<br>
           - Statisztikai elemzés</p>
    </div>

    <div class="box">
        <h2>4. Sütik (Cookies)</h2>
        <p>A weboldal sütiket használ a megfelelő működés érdekében. A sütik segítenek a felhasználói élmény javításában és a weboldal funkcióinak biztosításában.</p>
    </div>

    <div class="box">
        <h2>5. Adatok tárolása</h2>
        <p>A személyes adatokat csak a szükséges ideig tároljuk, és minden esetben törekszünk azok biztonságos kezelésére.</p>
    </div>

    <div class="box">
        <h2>6. Harmadik felek</h2>
        <p>A weboldal használhat harmadik féltől származó szolgáltatásokat (pl. analitika, hirdetések), amelyek saját adatvédelmi szabályzattal rendelkeznek.</p>
    </div>

    <div class="box">
        <h2>7. Felhasználói jogok</h2>
        <p>A felhasználót az alábbi jogok illetik meg:</p>
        <p>- Tájékoztatáshoz való jog<br>
           - Helyesbítés joga<br>
           - Törléshez való jog<br>
           - Adatkezelés korlátozásához való jog</p>
    </div>

    <div class="box">
        <h2>8. Kapcsolat</h2>
        <p>Amennyiben kérdésed van az adatkezeléssel kapcsolatban, kérjük vedd fel velünk a kapcsolatot az alábbi elérhetőségen:</p>
        <p><strong>Email:</strong> kapcsolat@email.hu</p>
    </div>

</div>

</body>
</html>