import { AudioSys } from '../core/audio.js';

export function setupTouchControls(touchMove, onBreak, onPlace) {
  const el = document.getElementById('touch-controls');
  if (window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 900) {
    el.classList.add('visible');
  }
  document.getElementById('btn-touch').addEventListener('click', () => el.classList.toggle('visible'));

  document.querySelectorAll('[data-move]').forEach(btn => {
    const dir = btn.dataset.move;
    const set = (v) => { touchMove[dir] = v; btn.classList.toggle('pressed', v); };
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); AudioSys.init(); set(true); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => btn.addEventListener(ev, () => set(false)));
  });

  const hold = (id, key) => {
    const b = document.getElementById(id);
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); AudioSys.init(); touchMove[key] = true; });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => b.addEventListener(ev, () => { touchMove[key] = false; }));
  };
  hold('touch-jump', 'jump');
  hold('touch-down', 'down');
  document.getElementById('touch-break').addEventListener('pointerdown', (e) => { e.preventDefault(); AudioSys.init(); onBreak(); });
  document.getElementById('touch-place').addEventListener('pointerdown', (e) => { e.preventDefault(); AudioSys.init(); onPlace(); });
}
