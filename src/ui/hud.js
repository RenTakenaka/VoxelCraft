let toastTimer = null;

export function showBlockToast(name) {
  const el = document.getElementById('block-toast');
  el.textContent = name;
  el.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.opacity = '0'; }, 1400);
}

export function updateHud({ pos, timeName, localLight, player }) {
  document.getElementById('coords').textContent = `${Math.floor(pos.x)}, ${Math.floor(pos.y)}, ${Math.floor(pos.z)}`;
  document.getElementById('time-label').textContent = timeName;
  document.getElementById('light-label').textContent = `${localLight}/10`;
  const mode = player.flying ? 'Fly' : player.inWater ? 'Swim' : player.sneaking ? 'Sneak' : player.sprinting ? 'Sprint' : 'Walk';
  document.getElementById('mode-label').textContent = mode;
}
