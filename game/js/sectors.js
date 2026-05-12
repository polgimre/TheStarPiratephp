const sectors = [

  {
    id: 1,

    name: 'Solara',

    x: 900,
    y: 800,

    star: {
      texture: 'star_yellow',
      scale: 0.8
    },

    planets: [
      {
        texture: 'planet_ocean',
        orbit: 250,
        angle: 40,
        scale: 0.5
      },

      {
        texture: 'planet_desert',
        orbit: 420,
        angle: 140,
        scale: 0.6
      },

      {
        texture: 'planet_gas',
        orbit: 700,
        angle: 260,
        scale: 1
      }
    ]
  },

  {
    id: 2,

    name: 'Varkhos',

    x: 3200,
    y: 1200,

    star: {
      texture: 'star_red',
      scale: 1
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 220,
        angle: 70,
        scale: 0.6
      },

      {
        texture: 'planet_toxic',
        orbit: 480,
        angle: 200,
        scale: 0.7
      }
    ]
  }
];

function preloadStars(scene) {

  scene.load.image('star_yellow', '/imgs/stars/star_yellow.png');
  scene.load.image('star_red', '/imgs/stars/star_red.png');
  scene.load.image('star_blue', '/imgs/stars/star_blue.png');
  scene.load.image('star_white', '/imgs/stars/star_white.png');
}

function createSectors(scene) {

  sectors.forEach(sector => {

    createSector(scene, sector);
  });
}

function createSector(scene, sector) {

  // NAP
  const star = scene.add.image(
    sector.x,
    sector.y,
    sector.star.texture
  );

  star.setScale(sector.star.scale);

  // glow
  const glow = scene.add.circle(
    sector.x,
    sector.y,
    300 * sector.star.scale,
    0xffcc66
  );

  glow.setAlpha(0.08);

  scene.tweens.add({
    targets: glow,
    alpha: 0.03,
    duration: 4000,
    yoyo: true,
    repeat: -1
  });

  // sector név
  const label = scene.add.text(
    sector.x,
    sector.y - 180,
    sector.name,
    {
      fontSize: '22px',
      fill: '#ffffff',
      backgroundColor: '#00000088',
      padding: {
        x: 10,
        y: 4
      }
    }
  );

  label.setOrigin(0.5);

  // bolygók
  sector.planets.forEach(planet => {

    const rad = Phaser.Math.DegToRad(planet.angle);

    const px = sector.x + Math.cos(rad) * planet.orbit;
    const py = sector.y + Math.sin(rad) * planet.orbit;

    createPlanet(
      scene,
      px,
      py,
      planet.texture,
      planet.scale
    );
  });
}