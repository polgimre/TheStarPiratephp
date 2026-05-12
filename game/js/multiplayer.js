let otherShips = {};

function loadAllShips(scene) {
  fetchAllShips()
    .then(data => {
      if (!data.success) {
        console.error(data.message);
        return;
      }

      data.ships.forEach(ship => {
        const isMe = Number(ship.user_id) === Number(data.current_user_id);

        if (isMe) return;

        const x = Number(ship.x);
        const y = Number(ship.y);

        if (!otherShips[ship.id]) {
          const sprite = scene.add.sprite(x, y, 'ship');
          sprite.setScale(0.045);
          sprite.setTint(0xff4444);

          const label = scene.add.text(x, y - 45, ship.username, {
            fontSize: '14px',
            fill: '#ffaaaa',
            backgroundColor: '#00000088',
            padding: { x: 5, y: 2 }
          }).setOrigin(0.5);

          otherShips[ship.id] = {
            sprite,
            label
          };
        } else {
          otherShips[ship.id].sprite.setPosition(x, y);
          otherShips[ship.id].label.setPosition(x, y - 45);
        }
      });
    })
    .catch(error => {
      console.error('Ships API hiba:', error);
    });
}

function startMultiplayerSync(scene) {
  loadAllShips(scene);

  scene.time.addEvent({
    delay: 3000,
    callback: () => loadAllShips(scene),
    loop: true
  });
}