let playerShip = null;
let shipData = null;

let targetX = null;
let targetY = null;
let targetMarker = null;

function createTargetMarker(scene) {
  targetMarker = scene.add.circle(0, 0, 8, 0x00ffff);
  targetMarker.setVisible(false);
}

function loadPlayerShip(scene, infoText) {
  fetchMyShip()
    .then(data => {
      if (!data.success) {
        infoText.setText('Hiba a hajó betöltésekor.');
        return;
      }

      shipData = data.ship;

      playerShip = scene.add.sprite(
        Number(shipData.x),
        Number(shipData.y),
        'ship_player'
      );

      playerShip.setScale(0.045);

      scene.tweens.add({
        targets: playerShip,
        angle: {
          from: -6,
          to: 19
        },
        scaleX: 0.045,
        scaleY: 0.045,
        duration: 7000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });

      scene.cameras.main.startFollow(playerShip, true, 0.08, 0.08);
      scene.cameras.main.setZoom(CAMERA_ZOOM);

      infoText.setText(
`The Starpirate
Ship: ${shipData.name}

Hull: ${shipData.hull}
Shield: ${shipData.shield}
Speed: ${shipData.speed}`
      );
    })
    .catch(error => {
      console.error(error);
      infoText.setText('API hiba: my_ship.php nem válaszol.');
    });
}

function setupPlayerInput(scene, infoText) {
  scene.input.on('pointerdown', pointer => {
    if (!playerShip) return;

    targetX = pointer.worldX;
    targetY = pointer.worldY;

    targetMarker.setPosition(targetX, targetY);
    targetMarker.setVisible(true);

    infoText.setText(
`The Starpirate
Célpont: X ${Math.round(targetX)} / Y ${Math.round(targetY)}`
    );
  });
}

function updatePlayerShip(delta, infoText) {
  if (!playerShip) return;
  if (targetX === null || targetY === null) return;

  const dx = targetX - playerShip.x;
  const dy = targetY - playerShip.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < 4) {
    playerShip.x = targetX;
    playerShip.y = targetY;

    savePlayerShipPosition();

    targetX = null;
    targetY = null;

    targetMarker.setVisible(false);
    infoText.setText('The Starpirate\nMegérkeztél, kapitány.');
    return;
  }

  const angle = Math.atan2(dy, dx);

  playerShip.rotation = angle + Math.PI;

  playerShip.x += Math.cos(angle) * SHIP_SPEED * delta / 1000;
  playerShip.y += Math.sin(angle) * SHIP_SPEED * delta / 1000;
}

function savePlayerShipPosition() {
  saveShipPositionApi(
    Math.round(playerShip.x),
    Math.round(playerShip.y)
  )
    .then(data => {
      if (!data.success) {
        console.error('Mentési hiba:', data.message);
      }
    })
    .catch(error => {
      console.error('API mentési hiba:', error);
    });
}