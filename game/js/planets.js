function preloadPlanets(scene) {
  scene.load.image('planet_ocean', 'assets/planets/planet_ocean.png');
  scene.load.image('planet_ice', 'assets/planets/planet_ice.png');
  scene.load.image('planet_lava', 'assets/planets/planet_lava.png');
  scene.load.image('planet_earthlike', 'assets/planets/planet_earthlike.png');
  scene.load.image('planet_gas', 'assets/planets/planet_gas.png');
  scene.load.image('planet_toxic', 'assets/planets/planet_toxic.png');

  // Temporary alias until a dedicated desert texture exists.
  scene.load.image('planet_desert', 'assets/planets/planet_earthlike.png');
}

function createPlanet(scene, x, y, texture, scale = 1, glowColor = 0x66aaff) {
  const glowOuter = scene.add.circle(x, y, 512 * scale, glowColor);
  glowOuter.setAlpha(0.01);

  const glowMid = scene.add.circle(x, y, 256 * scale, glowColor);
  glowMid.setAlpha(0.01);

  const glowInner = scene.add.circle(x, y, 128 * scale, glowColor);
  glowInner.setAlpha(0.01);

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

  return planet;
}

function createTestPlanets(scene) {

  createPlanet(scene, 900, 800, 'planet_ocean', 1);

  createPlanet(
    scene,
    4200,
    3600,
    'planet_lava',
    1.5,
    0xff5522
  );

  createPlanet(
    scene,
    900,
    4200,
    'planet_earthlike',
    0.8,
    0x55ff99
  );

  createPlanet(
    scene,
    2000,
    4000,
    'planet_gas',
    1.2,
    0xaaccff
  );

  createPlanet(
    scene,
    2800,
    3600,
    'planet_toxic',
    0.6,
    0x66ff33
  );

  createPlanet(
    scene,
    3200,
    800,
    'planet_ice',
    0.7,
    0xaaffff
  );

  createPlanet(
    scene,
    1500,
    2200,
    'planet_desert',
    0.9,
    0xffcc66
  );
}
