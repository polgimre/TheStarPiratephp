function preloadShips(scene) {

  scene.load.image(
    'ship_player',
    '/imgs/ships/ship_player.png'
  );

  scene.load.image(
    'ship_trader',
    '/imgs/ships/ship_trader.png'
  );

  scene.load.image(
    'ship_battleship',
    '/imgs/ships/ship_battleship.png'
  );

  scene.load.image(
    'ship_fighter',
    '/imgs/ships/ship_fighter.png'
  );

  scene.load.image(
    'ship_passenger',
    '/imgs/ships/ship_passenger.png'
  );

  scene.load.image(
    'ship_builder',
    '/imgs/ships/ship_builder.png'
  );
}
let npcShips = [];

function spawnNpcShip(
  scene,
  x,
  y,
  texture,
  scale = 0.02
) {

  const ship = scene.add.sprite(
    x,
    y,
    texture
  );

  ship.setScale(scale);

  // idle lebegés
  scene.tweens.add({
    targets: ship,
    angle: {
      from: -2,
      to: 2
    },
    duration: Phaser.Math.Between(4000, 7000),
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
  });

  npcShips.push({
    sprite: ship,

    speed: Phaser.Math.Between(10, 40),

    direction: Phaser.Math.FloatBetween(
      0,
      Math.PI * 2
    )
  });
}
function updateNpcShips(delta) {

  npcShips.forEach(npc => {

    npc.sprite.x +=
      Math.cos(npc.direction) *
      npc.speed *
      delta / 1000;

    npc.sprite.y +=
      Math.sin(npc.direction) *
      npc.speed *
      delta / 1000;

    npc.sprite.rotation =
      npc.direction + Math.PI;

  });
}
function createNpcTraffic(scene) {

  spawnNpcShip(
    scene,
    1400,
    1200,
    'ship_trader',
    0.07
  );

  spawnNpcShip(
    scene,
    1800,
    1600,
    'ship_passenger',
    0.1
  );

  spawnNpcShip(
    scene,
    2200,
    1400,
    'ship_builder',
    0.07
  );

  spawnNpcShip(
    scene,
    2600,
    1800,
    'ship_fighter',
    0.04
  );

  spawnNpcShip(
    scene,
    3200,
    2200,
    'ship_battleship',
    0.12
  );
}