let starsFar = [];
let starsMid = [];
let starsNear = [];

function createStarfield(scene) {
  starsFar = [];
  starsMid = [];
  starsNear = [];

  for (let i = 0; i < STAR_COUNTS.far; i++) {
    const star = scene.add.circle(
      Phaser.Math.Between(0, WORLD_WIDTH),
      Phaser.Math.Between(0, WORLD_HEIGHT),
      Phaser.Math.Between(1, 2),
      0x8899aa
    );

    star.setAlpha(Phaser.Math.FloatBetween(0.2, 0.6));
    starsFar.push(star);

    // Lassú forgás hozzáadása
    scene.tweens.add({
      targets: star,
      angle: 360,
      duration: 3000, // 5 perc egy teljes kör
      repeat: -1
    });
  }

  for (let i = 0; i < STAR_COUNTS.mid; i++) {
    const star = scene.add.circle(
      Phaser.Math.Between(0, WORLD_WIDTH),
      Phaser.Math.Between(0, WORLD_HEIGHT),
      Phaser.Math.Between(1, 3),
      0xbbddff
    );

    star.setAlpha(Phaser.Math.FloatBetween(0.5, 1));
    starsMid.push(star);

    // Közepes sebességű forgás
    scene.tweens.add({
      targets: star,
      angle: 360,
      duration: 1800, // 3 perc egy teljes kör
      repeat: -1
    });
  }

  for (let i = 0; i < STAR_COUNTS.near; i++) {
    const star = scene.add.circle(
      Phaser.Math.Between(0, WORLD_WIDTH),
      Phaser.Math.Between(0, WORLD_HEIGHT),
      Phaser.Math.Between(2, 4),
      0xffffff
    );

    star.setAlpha(Phaser.Math.FloatBetween(0.7, 1));
    starsNear.push(star);

    // Gyors forgás hozzáadása
    scene.tweens.add({
      targets: star,
      angle: 360,
      duration: 900, // 1.5 perc egy teljes kör
      repeat: -1
    });

    scene.tweens.add({
      targets: star,
      alpha: Phaser.Math.FloatBetween(0.2, 1),
      duration: Phaser.Math.Between(1000, 4000),
      repeat: -1,
      yoyo: true
    });
  }

  createNebulas(scene);
}

function createNebulas(scene) {
  for (let i = 0; i < 12; i++) {
    const nebula = scene.add.circle(
      Phaser.Math.Between(0, WORLD_WIDTH),
      Phaser.Math.Between(0, WORLD_HEIGHT),
      Phaser.Math.Between(120, 300),
      Phaser.Display.Color.RandomRGB().color
    );

    nebula.setAlpha(0.08);
  }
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