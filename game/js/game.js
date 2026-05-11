const config = {
  type: Phaser.AUTO,
  width: 1000,
  height: 700,
  backgroundColor: '#050814',
  scene: {
    preload,
    create,
    update
  }
};

const game = new Phaser.Game(config);

let playerShip;
let targetX = null;
let targetY = null;
let targetMarker;
let infoText;

const SHIP_SPEED = 180;

function preload() {
  createShipTexture(this);
}

function create() {
  createStarfield(this);

  infoText = this.add.text(20, 20, 'The Starpirate\nKattints az űrbe, és a hajó odarepül.', {
    fontSize: '18px',
    fill: '#ffffff',
    backgroundColor: '#00000088',
    padding: { x: 10, y: 8 }
  });

  playerShip = this.add.sprite(500, 350, 'ship');
  playerShip.setScale(1.4);

  targetMarker = this.add.circle(0, 0, 8, 0x00ffff);
  targetMarker.setVisible(false);

  this.input.on('pointerdown', (pointer) => {
    targetX = pointer.x;
    targetY = pointer.y;

    targetMarker.setPosition(targetX, targetY);
    targetMarker.setVisible(true);

    infoText.setText(
      `The Starpirate\nCélpont: X ${Math.round(targetX)} / Y ${Math.round(targetY)}`
    );
  });
}

function update(time, delta) {
  if (targetX === null || targetY === null) return;

  const dx = targetX - playerShip.x;
  const dy = targetY - playerShip.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < 4) {
    playerShip.x = targetX;
    playerShip.y = targetY;
    targetX = null;
    targetY = null;
    targetMarker.setVisible(false);
    infoText.setText('The Starpirate\nMegérkeztél, kapitány.');
    return;
  }

  const angle = Math.atan2(dy, dx);

  playerShip.rotation = angle + Math.PI / 2;

  playerShip.x += Math.cos(angle) * SHIP_SPEED * delta / 1000;
  playerShip.y += Math.sin(angle) * SHIP_SPEED * delta / 1000;
}

function createStarfield(scene) {
  for (let i = 0; i < 180; i++) {
    const x = Phaser.Math.Between(0, 1000);
    const y = Phaser.Math.Between(0, 700);
    const size = Phaser.Math.Between(1, 3);
    const alpha = Phaser.Math.FloatBetween(0.3, 1);

    const star = scene.add.circle(x, y, size, 0xffffff);
    star.setAlpha(alpha);
  }

  scene.add.circle(180, 180, 45, 0x334477).setAlpha(0.7);
  scene.add.circle(820, 520, 65, 0x663333).setAlpha(0.6);
  scene.add.circle(720, 160, 28, 0x336655).setAlpha(0.7);
}

function createShipTexture(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });

  // hajótest
  g.fillStyle(0xdddddd);
  g.beginPath();
  g.moveTo(24, 0);
  g.lineTo(44, 54);
  g.lineTo(24, 42);
  g.lineTo(4, 54);
  g.closePath();
  g.fillPath();

  // kabin
  g.fillStyle(0x00aaff);
  g.fillCircle(24, 24, 7);

  // motor
  g.fillStyle(0xff6600);
  g.fillTriangle(16, 48, 24, 66, 32, 48);

  g.generateTexture('ship', 48, 70);
  g.destroy();
}