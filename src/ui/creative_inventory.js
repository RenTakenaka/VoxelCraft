import { BLOCK, BLOCK_DEFS, isLightEmitter } from '../blocks/registry.js';
import { DEFAULT_HOTBAR, PALETTE_BLOCKS, INV_CATEGORIES, BLOCK_META } from '../blocks/definitions.js';
import { renderBlockIcon } from './icon_renderer.js';
import { showBlockToast } from './hud.js';

export function createCreativeInventory(state) {
  let activeCat = 'all';
  let searchQuery = '';
  let previewBlock = BLOCK.GRASS;
  let hoveredBlock = BLOCK.GRASS;
  let draggedBlock = null;

  const updatePreview = (blockId) => {
    previewBlock = blockId;
    const meta = BLOCK_META[blockId] || { cat: 'all', props: [] };
    const catObj = INV_CATEGORIES.find(c => c.id === meta.cat) || INV_CATEGORIES[0];
    renderBlockIcon(blockId, document.getElementById('inv-preview-canvas'));
    document.getElementById('inv-preview-name').textContent = BLOCK_DEFS[blockId].name;
    document.getElementById('inv-preview-cat').textContent = catObj.label;
    const propsEl = document.getElementById('inv-preview-props');
    propsEl.innerHTML = '';
    meta.props.forEach(p => {
      const pill = document.createElement('span');
      pill.className = 'inv-prop-pill';
      pill.textContent = p;
      propsEl.appendChild(pill);
    });
    document.getElementById('inv-assign-btn').textContent = `Put in Slot ${state.selectedSlot + 1}`;
  };

  const renderTabs = () => {
    const tabs = document.getElementById('inv-tabs');
    tabs.innerHTML = '';
    INV_CATEGORIES.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'inv-tab' + (activeCat === cat.id ? ' active' : '');
      btn.innerHTML = `<span>${cat.icon}</span><span>${cat.label}</span>`;
      btn.addEventListener('click', () => { activeCat = cat.id; renderTabs(); renderGrid(); });
      tabs.appendChild(btn);
    });
  };

  const renderInvHotbar = () => {
    const row = document.getElementById('inv-hotbar-row');
    row.innerHTML = '';
    state.hotbar.forEach((blockId, idx) => {
      const slot = document.createElement('div');
      slot.className = 'inv-hb-slot' + (idx === state.selectedSlot ? ' active' : '');
      slot.innerHTML = `<span class="slot-num">${idx + 1}</span>`;
      const icon = document.createElement('canvas');
      icon.width = 48; icon.height = 48;
      renderBlockIcon(blockId, icon);
      slot.appendChild(icon);
      slot.addEventListener('click', () => { state.selectSlot(idx); renderInvHotbar(); updatePreview(previewBlock); });
      slot.addEventListener('dragover', (e) => { e.preventDefault(); slot.classList.add('drag-over'); });
      slot.addEventListener('dragleave', () => slot.classList.remove('drag-over'));
      slot.addEventListener('drop', (e) => {
        e.preventDefault(); slot.classList.remove('drag-over');
        if (draggedBlock !== null) {
          state.hotbar[idx] = draggedBlock;
          state.selectSlot(idx);
          renderInvHotbar();
          updatePreview(draggedBlock);
          showBlockToast(`${BLOCK_DEFS[draggedBlock].name} → Slot ${idx + 1}`);
          draggedBlock = null;
        }
      });
      row.appendChild(slot);
    });
  };

  const renderGrid = () => {
    const grid = document.getElementById('inv-grid');
    grid.innerHTML = '';
    const q = searchQuery.trim().toLowerCase();
    const list = PALETTE_BLOCKS.filter(id => {
      const meta = BLOCK_META[id] || { cat: 'all' };
      return (activeCat === 'all' || meta.cat === activeCat) && (!q || BLOCK_DEFS[id].name.toLowerCase().includes(q));
    });
    if (!list.length) {
      grid.innerHTML = `<div class="inv-empty" style="grid-column:1/-1">No blocks match "${searchQuery}".</div>`;
      return;
    }
    list.forEach(blockId => {
      const item = document.createElement('div');
      item.className = 'inv-item' + (blockId === previewBlock ? ' selected' : '');
      item.draggable = true;
      const icon = document.createElement('canvas');
      icon.width = 52; icon.height = 52;
      renderBlockIcon(blockId, icon);
      const label = document.createElement('span');
      label.textContent = BLOCK_DEFS[blockId].name;
      item.append(icon, label);
      if (isLightEmitter(blockId)) {
        const dot = document.createElement('div');
        dot.className = 'inv-light-dot';
        item.appendChild(dot);
      }
      item.addEventListener('mouseenter', () => {
        hoveredBlock = blockId; updatePreview(blockId);
        grid.querySelectorAll('.inv-item').forEach(el => el.classList.remove('selected'));
        item.classList.add('selected');
      });
      item.addEventListener('click', () => {
        state.hotbar[state.selectedSlot] = blockId;
        state.selectSlot(state.selectedSlot);
        renderInvHotbar(); updatePreview(blockId);
      });
      item.addEventListener('dblclick', () => {
        state.hotbar[state.selectedSlot] = blockId;
        state.selectSlot(state.selectedSlot);
        state.closeInventory();
      });
      item.addEventListener('dragstart', () => { draggedBlock = blockId; hoveredBlock = blockId; updatePreview(blockId); });
      grid.appendChild(item);
    });
  };

  const searchInput = document.getElementById('inv-search');
  const clearBtn = document.getElementById('inv-search-clear');
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    clearBtn.classList.toggle('visible', searchQuery.length > 0);
    renderGrid();
  });
  clearBtn.addEventListener('click', () => {
    searchQuery = ''; searchInput.value = ''; clearBtn.classList.remove('visible');
    renderGrid(); searchInput.focus();
  });
  document.getElementById('inv-assign-btn').addEventListener('click', () => {
    state.hotbar[state.selectedSlot] = previewBlock;
    state.selectSlot(state.selectedSlot);
    renderInvHotbar();
  });
  document.getElementById('inv-reset-hotbar').addEventListener('click', () => {
    state.hotbar.splice(0, state.hotbar.length, ...DEFAULT_HOTBAR);
    state.selectSlot(state.selectedSlot);
    renderInvHotbar();
    updatePreview(state.hotbar[state.selectedSlot]);
    showBlockToast('Hotbar reset to default');
  });

  return {
    render() { renderTabs(); renderGrid(); renderInvHotbar(); updatePreview(state.hotbar[state.selectedSlot]); },
    getHoveredBlock: () => hoveredBlock,
  };
}
