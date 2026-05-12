let loadingScreen = null;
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

  // játékos hajó
  preloadShips(this);

  // napok
  preloadStars(this);

  // bolygók
  preloadPlanets(this);
}

function create() {

  loadingScreen = createLoadingScreen(this);

  // háttér / csillagmező
  createStarfield(this);

  // sector rendszer
  createSectors(this);

  // világméret
  this.cameras.main.setBounds(
    0,
    0,
    WORLD_WIDTH,
    WORLD_HEIGHT
  );
  createNpcTraffic(this);
  // HUD
  hudText = createHUD(this);

  // célpont marker
  createTargetMarker(this);

  // saját hajó
  loadPlayerShip(this, hudText);

  // input kezelés
  setupPlayerInput(this, hudText);

  // multiplayer szinkron
  startMultiplayerSync(this);

  // üdvözlő üzenet
  showNotification(this, 'Welcome to The Starpirate');
}

function update(time, delta) {
  updateNpcShips(delta);
  // háttér animáció
  animateStars(delta);

  // játékos hajó frissítés
  updatePlayerShip(delta, hudText);
}
setTimeout(() => {
  destroyLoadingScreen(loadingScreen);
}, 3000);