const config = {
  type: Phaser.AUTO,

  width: window.innerWidth,
  height: window.innerHeight,

  backgroundColor: COLORS.background,

  scene: {
    preload,
    create,
    update
  }
};

const game = new Phaser.Game(config);

let hudText = null;

function preload() {

  // hajó
  this.load.image('ship', '/imgs/ship.png');

  // bolygók
  preloadPlanets(this);
}

function create() {

  // háttér
  createStarfield(this);

  // teszt bolygók
  createTestPlanets(this);

  // kamera határ
  this.cameras.main.setBounds(
    0,
    0,
    WORLD_WIDTH,
    WORLD_HEIGHT
  );

  // HUD
  hudText = createHUD(this);

  // célpont marker
  createTargetMarker(this);

  // játékos hajó
  loadPlayerShip(this, hudText);

  // input kezelés
  setupPlayerInput(this, hudText);

  // multiplayer sync
  startMultiplayerSync(this);

  // induló üzenet
  showNotification(this, 'Welcome to The Starpirate');
}

function update(time, delta) {

  // csillag animáció
  animateStars(delta);

  // játékos hajó update
  updatePlayerShip(delta, hudText);
}