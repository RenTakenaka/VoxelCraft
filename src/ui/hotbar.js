import { BLOCK_DEFS } from '../blocks/registry.js';
import { renderBlockIcon } from './icon_renderer.js';

export function renderHotbar(hotbar, selectedSlot, onSelect) {
  const bar = document.getElementById('hotbar');
  bar.innerHTML = '';
  hotbar.forEach((blockId, idx) => {
    const slot = document.createElement('div');
    slot.className = 'hotbar-slot' + (idx === selectedSlot ? ' active' : '');
    slot.title = BLOCK_DEFS[blockId].name;
    const num = document.createElement('span');
    num.className = 'slot-num';
    num.textContent = String(idx + 1);
    const icon = document.createElement('canvas');
    icon.width = 48; icon.height = 48;
    renderBlockIcon(blockId, icon);
    slot.append(num, icon);
    slot.addEventListener('click', (e) => { e.stopPropagation(); onSelect(idx); });
    bar.appendChild(slot);
  });
}
