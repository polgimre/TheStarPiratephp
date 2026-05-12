async function apiGet(url) {
  const response = await fetch(url);
  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error('Nem JSON válasz:', text);
    throw error;
  }
}

async function apiPost(url, data) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error('Nem JSON válasz:', text);
    throw error;
  }
}

function fetchMyShip() {
  return apiGet('api/my_ship.php');
}

function fetchAllShips() {
  return apiGet('api/ships.php');
}

function saveShipPositionApi(x, y) {
  return apiPost('api/move_ship.php', { x, y });
}