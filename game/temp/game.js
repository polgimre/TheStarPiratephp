let playerShip;
let shipData = null;
let targetX = null;
let targetY = null;
let targetMarker;
let infoText;
let otherShips = {};
let starsFar = [];
let starsMid = [];
let starsNear = [];

const SHIP_SPEED = 180;

const WORLD_WIDTH = 5000;
const WORLD_HEIGHT = 5000;

const config = {
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#050814',
  scene: {
    preload,
    create,
    update
  }
};

const game = new Phaser.Game(config);

function preload() {

  this.load.image('ship', '/imgs/ship.png');

  this.load.image('planet_blue', 'assets/planets/planet_blue.png');
  this.load.image('planet_red', 'assets/planets/planet_red.png');
  this.load.image('planet_green', 'assets/planets/planet_green.png');
}

function create() {
  createStarfield(this);

this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  infoText = this.add.text(20, 20, 'The Starpirate\nKapcsolódás...', {
    fontSize: '18px',
    fill: '#ffffff',
    backgroundColor: '#00000088',
    padding: { x: 10, y: 8 }
  });
  infoText.setScrollFactor(0);

  targetMarker = this.add.circle(0, 0, 8, 0x00ffff);
  targetMarker.setVisible(false);

  fetch('api/my_ship.php')
    .then(res => res.json())
    .then(data => {
      if (!data.success) {
        infoText.setText('Hiba a hajó betöltésekor.');
        return;
      }

      shipData = data.ship;

      playerShip = this.add.sprite(
        Number(shipData.x),
        Number(shipData.y),
        'ship'
      );

      playerShip.setScale(0.14);
      this.tweens.add({
  targets: playerShip,
    angle: {
    from: -6,
    to: 19
  },
  scaleX: 0.145,
  scaleY: 0.145,
  duration: 7000,
  yoyo: true,
  repeat: -1,
  ease: 'Sine.easeInOut'
});
      this.cameras.main.startFollow(playerShip, true, 0.08, 0.08);
      this.cameras.main.setZoom(1);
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

  this.input.on('pointerdown', (pointer) => {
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

  loadAllShips(this);

  this.time.addEvent({
    delay: 3000,
    callback: () => loadAllShips(this),
    loop: true
  });
}

function update(time, delta) {
  animateStars(delta);

  if (!playerShip) return;
  if (targetX === null || targetY === null) return;

  const dx = targetX - playerShip.x;
  const dy = targetY - playerShip.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < 4) {
    playerShip.x = targetX;
    playerShip.y = targetY;

    saveShipPosition(Math.round(playerShip.x), Math.round(playerShip.y));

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

function animateStars(delta) {
  const d = delta / 16.67;

  starsFar.forEach(star => {
    star.x -= 0.02 * d;
    if (star.x < 0) star.x = WORLD_WIDTH;
  });

  starsMid.forEach(star => {
    star.x -= 0.05 * d;
    if (star.x < 0) star.x = WORLD_WIDTH;
  });

  starsNear.forEach(star => {
    star.x -= 0.1 * d;
    if (star.x < 0) star.x = WORLD_WIDTH;
  });
}

function createStarfield(scene) {

  // TÁVOLI csillagok
  for (let i = 0; i < 400; i++) {

    const star = scene.add.circle(
      Phaser.Math.Between(0, WORLD_WIDTH),
      Phaser.Math.Between(0, WORLD_HEIGHT),
      Phaser.Math.Between(1, 2),
      0x8899aa
    );

    star.setAlpha(Phaser.Math.FloatBetween(0.2, 0.6));

    starsFar.push(star);
  }

  // KÖZELI csillagok
  for (let i = 0; i < 200; i++) {

    const star = scene.add.circle(
      Phaser.Math.Between(0, WORLD_WIDTH),
      Phaser.Math.Between(0, WORLD_HEIGHT),
      Phaser.Math.Between(1, 3),
      0xbbddff
    );

    star.setAlpha(Phaser.Math.FloatBetween(0.5, 1));

    starsMid.push(star);
  }

  // NAGY fényes csillagok
  for (let i = 0; i < 80; i++) {

    const star = scene.add.circle(
      Phaser.Math.Between(0, WORLD_WIDTH),
      Phaser.Math.Between(0, WORLD_HEIGHT),
      Phaser.Math.Between(2, 4),
      0xffffff
    );

    star.setAlpha(Phaser.Math.FloatBetween(0.7, 1));

    starsNear.push(star);

    // pulzálás
    scene.tweens.add({
      targets: star,
      alpha: Phaser.Math.FloatBetween(0.2, 1),
      duration: Phaser.Math.Between(1000, 4000),
      repeat: -1,
      yoyo: true
    });
  }

  // köd/nebulák
  for (let i = 0; i < 12; i++) {

    const nebula = scene.add.circle(
      Phaser.Math.Between(0, WORLD_WIDTH),
      Phaser.Math.Between(0, WORLD_HEIGHT),
      Phaser.Math.Between(120, 300),
      Phaser.Display.Color.RandomRGB().color
    );

    nebula.setAlpha(0.08);
  }

  // bolygók
  
  createPlanet(scene, 900, 800, 'planet_blue', 1);
  createPlanet(scene, 4200, 3600, 'planet_red', 1.5);
  createPlanet(scene, 900, 4200, 'planet_green', 0.8);
  createPlanet(scene, 2000, 4000, 'planet_blue', 1.2);
  createPlanet(scene, 2800, 3600, 'planet_red', 0.3);
  createPlanet(scene, 3200, 800, 'planet_green', 0.5);
  
}

function createPlanet(scene, x, y, texture, scale = 1) {

  // Elmosódott glow effektus több réteggel
  const glowOuter = scene.add.circle(x, y, 512 * scale, 0x66aaff);
  glowOuter.setAlpha(0.01);

  const glowMid = scene.add.circle(x, y, 256 * scale, 0x66aaff);
  glowMid.setAlpha(0.01);

  const glowInner = scene.add.circle(x, y, 128 * scale, 0x66aaff);
  glowInner.setAlpha(0.01);

  // Pulzáló animáció az összes glow rétegre
  scene.tweens.add({
    targets: [glowOuter, glowMid, glowInner],
    alpha: { from: 0.03, to: 0.02 },
    duration: 3000,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
  });

  const planet = scene.add.image(x, y, texture);

  planet.setScale(scale);

  scene.tweens.add({
    targets: planet,
    angle: 360,
    duration: 120000,
    repeat: -1
  });
}



function saveShipPosition(x, y) {
  fetch('api/move_ship.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ x, y })
  })
    .then(res => res.json())
    .then(data => {
      if (!data.success) {
        console.error('Mentési hiba:', data.message);
      }
    })
    .catch(error => {
      console.error('API mentési hiba:', error);
    });
}
function loadAllShips(scene) {
  fetch('api/ships.php')
    .then(res => res.json())
    .then(data => {
      if (!data.success) {
        console.error(data.message);
        return;
      }

      data.ships.forEach(ship => {
        const isMe = Number(ship.user_id) === Number(data.current_user_id);

        if (isMe) return;

        if (!otherShips[ship.id]) {
          const sprite = scene.add.sprite(Number(ship.x), Number(ship.y), 'ship');
          sprite.setScale(0.14);
          sprite.setTint(0xff4444);

          const label = scene.add.text(Number(ship.x), Number(ship.y) - 45, ship.username, {
            fontSize: '14px',
            fill: '#ffaaaa',
            backgroundColor: '#00000088',
            padding: { x: 5, y: 2 }
          }).setOrigin(0.5);

          otherShips[ship.id] = { sprite, label };
        } else {
          otherShips[ship.id].sprite.setPosition(Number(ship.x), Number(ship.y));
          otherShips[ship.id].label.setPosition(Number(ship.x), Number(ship.y) - 45);
        }
      });
    })
    .catch(error => {
      console.error('Ships API hiba:', error);
    });
}
function animateStars() {

  starsFar.forEach(star => {
    star.x -= 0.02;

    if (star.x < 0) {
      star.x = WORLD_WIDTH;
    }
  });

  starsMid.forEach(star => {
    star.x -= 0.05;

    if (star.x < 0) {
      star.x = WORLD_WIDTH;
    }
  });

  starsNear.forEach(star => {
    star.x -= 0.1;

    if (star.x < 0) {
      star.x = WORLD_WIDTH;
    }
  });
}