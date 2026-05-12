function createLoadingScreen(scene) {

  const width = scene.cameras.main.width;
  const height = scene.cameras.main.height;

  // háttér
  const bg = scene.add.rectangle(
    width / 2,
    height / 2,
    width,
    height,
    0x000000
  );

  bg.setScrollFactor(0);

  // cím
  const title = scene.add.text(
    width / 2,
    height / 2 - 120,
    'THE STARPIRATE',
    {
      fontSize: '48px',
      fill: '#0d99a8',
      fontStyle: 'bold'
    }
  )
  .setOrigin(0.5)
  .setScrollFactor(0);

  // subtitle
  const subtitle = scene.add.text(
    width / 2,
    height / 2 - 50,
    'Connecting to galaxy...',
    {
      fontSize: '22px',
      fill: '#2650ce'
    }
  )
  .setOrigin(0.5)
  .setScrollFactor(0);

  // loading bar háttér
  const barBg = scene.add.rectangle(
    width / 2,
    height / 2 + 50,
    400,
    24,
    0x222222
  );

  barBg.setScrollFactor(0);

  // loading bar
  const bar = scene.add.rectangle(
    width / 2 - 200,
    height / 2 + 50,
    10,
    24,
    0x44ccff
  );

  bar.setOrigin(0, 0.5);
  bar.setScrollFactor(0);

  // animáció
  scene.tweens.add({
    targets: bar,
    width: 400,
    duration: 2500,
    ease: 'Sine.easeInOut'
  });

  // title glow
  scene.tweens.add({
    targets: title,
    alpha: 0.5,
    duration: 1500,
    yoyo: true,
    repeat: -1
  });

  return {
    bg,
    title,
    subtitle,
    barBg,
    bar
  };
}

function destroyLoadingScreen(loading) {

  Object.values(loading).forEach(obj => {
    obj.destroy();
  });
}