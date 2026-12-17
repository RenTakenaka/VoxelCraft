import { BLOCK_DEFS } from '../blocks/registry.js';
import { getTorchTipOffset } from '../../assets/voxelcraft/models/block/torch.js';
import { torchFacing } from '../world/world.js';

const particles = [];
const debrisGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
const emberGeo = new THREE.BoxGeometry(0.06, 0.06, 0.06);
let emberTimer = 0;

export function spawnBreakParticles(scene, bx, by, bz, blockId) {
  const def = BLOCK_DEFS[blockId];
  const mat = new THREE.MeshLambertMaterial({ color: def?.color || 0xffffff });
  for (let i = 0; i < 14; i++) {
    const m = new THREE.Mesh(debrisGeo, mat);
    m.position.set(bx + 0.15 + Math.random() * 0.7, by + 0.15 + Math.random() * 0.7, bz + 0.15 + Math.random() * 0.7);
    scene.add(m);
    particles.push({
      mesh: m,
      vx: (Math.random() - 0.5) * 3.8,
      vy: 1.6 + Math.random() * 2.8,
      vz: (Math.random() - 0.5) * 3.8,
      life: 0.45 + Math.random() * 0.25,
      isEmber: false,
    });
  }
}

export function updateParticles(dt, scene, torchPositions, playerPos) {
  emberTimer += dt;
  if (emberTimer > 0.22 && torchPositions.length > 0 && particles.length < 40) {
    emberTimer = 0;
    const tp = torchPositions[Math.floor(Math.random() * torchPositions.length)];
    if (Math.hypot(tp.x - playerPos.x, tp.z - playerPos.z) < 28) {
      const tip = getTorchTipOffset(torchFacing.get(`${tp.x},${tp.y},${tp.z}`) || 'up');
      const em = new THREE.Mesh(emberGeo, new THREE.MeshBasicMaterial({ color: Math.random() > 0.4 ? 0xfbbf24 : 0xf97316 }));
      em.position.set(tp.x + tip[0] + (Math.random() - 0.5) * 0.07, tp.y + tip[1], tp.z + tip[2] + (Math.random() - 0.5) * 0.07);
      scene.add(em);
      particles.push({ mesh: em, vx: (Math.random() - 0.5) * 0.2, vy: 0.75 + Math.random() * 0.35, vz: (Math.random() - 0.5) * 0.2, life: 0.55, isEmber: true });
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { scene.remove(p.mesh); particles.splice(i, 1); continue; }
    p.vy -= (p.isEmber ? 0.4 : 14) * dt;
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.y += p.vy * dt;
    p.mesh.position.z += p.vz * dt;
    p.mesh.rotation.x += dt * 6;
    p.mesh.rotation.y += dt * 5;
    p.mesh.scale.setScalar(Math.max(0.01, p.life * 2));
  }
}
