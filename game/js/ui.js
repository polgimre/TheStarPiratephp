let infoText = null;

function createHUD(scene) {

  infoText = scene.add.text(
    20,
    20,
    'The Starpirate\nKapcsolódás...',
    {
      fontSize: '18px',
      fill: '#ffffff',
      backgroundColor: '#00000088',
      padding: {
        x: 10,
        y: 8
      }
    }
  );

  // fix HUD
  infoText.setScrollFactor(0);

  return infoText;
}

function updateHUD(text) {

  if (!infoText) return;

  infoText.setText(text);
}

function showNotification(scene, message) {

  const notification = scene.add.text(
    window.innerWidth / 2,
    80,
    message,
    {
      fontSize: '22px',
      fill: '#ffffff',
      backgroundColor: '#000000cc',
      padding: {
        x: 20,
        y: 10
      }
    }
  )
  .setOrigin(0.5);

  notification.setScrollFactor(0);

  scene.tweens.add({
    targets: notification,
    alpha: 0,
    y: 40,
    duration: 3000,
    onComplete: () => {
      notification.destroy();
    }
  });
}