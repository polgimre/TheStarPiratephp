const sectors = [

  {
    id: 1,

    name: 'Solara',

    x: 900,
    y: 800,

    star: {
      texture: 'star_yellow',
      scale: 0.5
    },

    planets: [
      {
        texture: 'planet_ocean',
        orbit: 800,
        angle: 40,
        scale: 0.1
      },

      {
        texture: 'planet_desert',
        orbit: 600,
        angle: 140,
        scale: 0.12
      },

      {
        texture: 'planet_gas',
        orbit: 1000,
        angle: 260,
        scale: 0.4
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
      scale: 0.8
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 500,
        angle: 70,
        scale: 0.1
      },

      {
        texture: 'planet_toxic',
        orbit: 1000,
        angle: 200,
        scale: 0.05
      },
      {
        texture: 'planet_ice',
        orbit: 2000,
        angle: 270,
        scale: 0.07
      }
    ]
  },
  {
    id: 3,

    name: 'Aetheron',
    x: 6200,
    y: 1000,

    star: {
      texture: 'star_white',
      scale: 0.9
    },

    planets: [
      {
        texture: 'planet_ice',
        orbit: 1500,
        angle: 70,
        scale: 0.11
      },

      {
        texture: 'planet_earthlike',
        orbit: 500,
        angle: 200,
        scale: 0.1
      },
      {
        texture: 'planet_ocean',
        orbit: 700,
        angle: 270,
        scale: 0.07
      }
    ]
  },
  {
    id: 4,

    name: 'Helion',

    x: 13200,
    y: 1200,

    star: {
      texture: 'star_red',
      scale: 0.4
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 300,
        angle: 70,
        scale: 0.15
      },

      {
        texture: 'planet_gas',
        orbit: 1500,
        angle: 200,
        scale: 0.2
      },
      {
        texture: 'planet_ice',
        orbit: 2000,
        angle: 270,
        scale: 0.6
      }
    ]
  },
  {
    id: 5,

    name: 'Novaris',

    x: 19200,
    y: 1200,

    star: {
      texture: 'star_blue',
      scale: 0.9
    },

    planets: [
      {
        texture: 'planet_ocean',
        orbit: 500,
        angle: 70,
        scale: 0.15
      },

      {
        texture: 'planet_gas',
        orbit: 800,
        angle: 200,
        scale: 0.2
      },
      {
        texture: 'planet_ice',
        orbit: 1000,
        angle: 270,
        scale: 0.05
      }
    ]
  },
    {
    id: 6,

    name: 'Aurion',

    x: 1200,
    y: 5000,

    star: {
      texture: 'star_blue',
      scale: 0.6
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 550,
        angle: 70,
        scale: 0.15
      },

      {
        texture: 'planet_ocean',
        orbit: 600,
        angle: 200,
        scale: 0.1
      },
      {
        texture: 'planet_ice',
        orbit: 1000,
        angle: 270,
        scale: 0.08
      }
    ]
  },
      {
    id: 7,

    name: 'Pangea',

    x: 6200,
    y: 5600,

    star: {
      texture: 'star_yellow',
      scale: 0.5
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 450,
        angle: 70,
        scale: 0.015
      },

      {
        texture: 'planet_earthlike',
        orbit: 600,
        angle: 200,
        scale: 0.1
      },
      {
        texture: 'planet_ice',
        orbit: 1000,
        angle: 2,
        scale: 0.02
      }
    ]
  },
      {
    id: 8,

    name: 'Hermes',

    x: 4500,
    y: 12000,

    star: {
      texture: 'star_blue',
      scale: 0.5
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 250,
        angle: 70,
        scale: 0.03
      },

      {
        texture: 'planet_ocean',
        orbit: 600,
        angle: 200,
        scale: 0.05
      },
      {
        texture: 'planet_earthlike',
        orbit: 1000,
        angle: 80,
        scale: 0.09
      },
      {
        texture: 'planet_gas',
        orbit: 1600,
        angle: 30,
        scale: 0.6
      }
    ]
  },
        {
    id: 9,

    name: 'Xylophar',

    x: 5900,
    y: 19000,

    star: {
      texture: 'star_white',
      scale: 1
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 250,
        angle: 70,
        scale: 0.06
      },

      {
        texture: 'planet_ocean',
        orbit: 600,
        angle: 200,
        scale: 0.1
      },
      {
        texture: 'planet_earthlike',
        orbit: 1000,
        angle: 300,
        scale: 0.09
      },
      {
        texture: 'planet_gas',
        orbit: 1600,
        angle: 30,
        scale: 0.5
      }
    ]
  },
        {
    id: 10,

    name: 'Zenitor',

    x: 11000,
    y: 3000,

    star: {
      texture: 'star_white',
      scale: 1
    },

    planets: [

      {
        texture: 'planet_ocean',
        orbit: 600,
        angle: 150,
        scale: 0.3
      },
      {
        texture: 'planet_earthlike',
        orbit: 1000,
        angle: 80,
        scale: 0.2
      },
      {
        texture: 'planet_gas',
        orbit: 1600,
        angle: 30,
        scale: 0.5
      }
    ]
  },
        {
    id: 11,

    name: 'Hercules',

    x: 19000,
    y: 15000,

    star: {
      texture: 'star_red',
      scale: 0.8
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 250,
        angle: 70,
        scale: 0.03
      },

      {
        texture: 'planet_ocean',
        orbit: 1600,
        angle: 10,
        scale: 0.05
      },
      {
        texture: 'planet_lava',
        orbit: 600,
        angle: 270,
        scale: 0.09
      },
      {
        texture: 'planet_toxin',
        orbit: 1000,
        angle: 350,
        scale: 0.1
      }
    ]
  },
        {
    id: 12,

    name: 'Hades',

    x: 18000,
    y: 17900,

    star: {
      texture: 'star_white',
      scale: 1.2
    },

    planets: [
      {
        texture: 'planet_lava',
        orbit: 950,
        angle: 180,
        scale: 0.03
      },

      {
        texture: 'planet_toxin',
        orbit: 1600,
        angle: 66,
        scale: 0.05
      },
      {
        texture: 'planet_earthlike',
        orbit: 1666,
        angle: 5,
        scale: 0.06
      },
      {
        texture: 'planet_gas',
        orbit: 1600,
        angle: 30,
        scale: 0.1
      }
    ]
  },
];

function preloadStars(scene) {

  scene.load.image('star_yellow', 'assets/stars/star_yellow.png');
  scene.load.image('star_red', 'assets/stars/star_red.png');
  scene.load.image('star_blue', 'assets/stars/star_blue.png');
  scene.load.image('star_white', 'assets/stars/star_white.png');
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

  // csillag forgás
  scene.tweens.add({
    targets: star,
    angle: 360,
    duration: 240000, // 4 perc egy teljes kör
    repeat: -1
  });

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