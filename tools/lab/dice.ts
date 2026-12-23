import * as THREE from 'three';
import { DICE, type DiceSkinId } from '../../src/content/dice';
import { makeDice } from '../../src/three/dice';
import { showing } from '../../src/three/dice-body';
import { bestTurn, simulate } from '../../src/three/dice-physics';

/**
 * No query: all 15 looks standing still, `&side=6` picks the top number.
 * ?skin=lahore-eent&values=3,5 throws those dice, and a click throws again. `&at=0.9` stops the throw at that second.
 * ?strip=lahore-eent&values=3,5&luck=4 shows six moments of one throw side by side. `luck` picks the throw.
 * ?close=lahore-eent shows one look large, all six sides.
 * ?find=2 searches for new throws of two dice (or 1) and lists the numbers for GOOD_THROWS.
 */
const ask = new URLSearchParams(location.search);
const canvas = document.querySelector('canvas')!;
const note = document.querySelector('pre')!;

if (ask.has('find')) find(Number(ask.get('find')) === 1 ? 1 : 2);
else if (ask.has('strip')) strip(ask.get('strip') as DiceSkinId);
else stage();

function stage(): void {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor('#1d5c58');
  const scene = new THREE.Scene();
  const night = ask.has('night');
  scene.add(new THREE.HemisphereLight(night ? '#8fb0ff' : '#fff6e0', '#24504c', night ? 0.8 : 1.5));
  const sun = new THREE.DirectionalLight(night ? '#9fb4ff' : '#ffe2ae', night ? 0.9 : 2.4);
  sun.position.set(4, 9, 6);
  scene.add(sun);
  const eye = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const updates: ((t: number, dt: number) => void)[] = [];
  const only = ask.get('close') as DiceSkinId | null;
  const skin = ask.get('skin') as DiceSkinId | null;

  if (skin) {
    const dice = makeDice();
    scene.add(dice.root);
    const values = (ask.get('values') ?? '3,5').split(',').map(Number);
    const stop = Number(ask.get('at') ?? 99);
    let time = 0;
    const go = (): void => {
      const began = performance.now();
      time = 0;
      void dice.throw(values, skin).then(() => {
        note.textContent = `${skin} ${values.join(' + ')} settled after ${time.toFixed(2)} s`;
        Object.assign(globalThis, { settled: time, info: { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles } });
      });
      note.textContent = `ready in ${(performance.now() - began).toFixed(0)} ms`;
    };
    updates.push((t, dt) => {
      // Small even steps, so a slow test machine still shows the true motion.
      for (let left = Math.min(dt, stop - time); left > 0; left -= 1 / 120) {
        const slice = Math.min(left, 1 / 120);
        time += slice;
        dice.update(t, slice);
      }
    });
    addEventListener('click', go);
    go();
    eye.position.set(0, 9.6, 7.6);
    eye.lookAt(0, 0.5, 0);
  } else {
    // Still looks, borrowed from finished throws so the page shows exactly what the game shows.
    const picks = only ? DICE.filter(({ id }) => id === only) : [...DICE];
    const top = Number(ask.get('side') ?? 0);
    picks.forEach(({ id }, i) => {
      for (let value = 1; value <= (only ? 6 : 1); value += 1) {
        const dice = makeDice();
        void dice.throw([only ? value : top || (i % 6) + 1], id);
        dice.hide();
        dice.root.visible = true;
        if (only) dice.root.position.set((((value - 1) % 3) - 1) * 2.7, 0, Math.floor((value - 1) / 3) * 2.7 - 1.3);
        else dice.root.position.set((Math.floor(i / 3) - 2) * 2.6, 0, ((i % 3) - 1) * 2.6);
        dice.root.children[0].quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.32).multiply(showing(only ? value : top || (i % 6) + 1));
        scene.add(dice.root);
      }
    });
    eye.position.set(0, only ? 9 : 14.6, only ? 7 : 10.2);
    eye.lookAt(0, 0.3, 0.1);
  }

  let last = 0;
  renderer.setAnimationLoop((ms) => {
    const now = ms / 1000;
    const { clientWidth: width, clientHeight: height } = canvas;
    renderer.setSize(width, height, false);
    eye.aspect = width / height;
    eye.updateProjectionMatrix();
    updates.forEach((update) => update(now, Math.min(0.1, now - last)));
    last = now;
    renderer.render(scene, eye);
  });
}

function strip(skin: DiceSkinId): void {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setScissorTest(true);
  const { clientWidth: width, clientHeight: height } = canvas;
  renderer.setSize(width, height, false);
  const [w, h] = [Math.floor(width / 3), Math.floor(height / 2)];
  const eye = new THREE.PerspectiveCamera(32, w / h, 0.1, 100);
  eye.position.set(0, 9.6, 7.6);
  eye.lookAt(0, 0.6, 0);
  const values = (ask.get('values') ?? '3,5').split(',').map(Number);
  const luck = Number(ask.get('luck') ?? 1);
  const times = (ask.get('times') ?? '0.12,0.4,0.8,1.2,1.6,2.0').split(',').map(Number);
  times.forEach((stop, k) => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1d5c58');
    scene.add(new THREE.HemisphereLight('#fff6e0', '#24504c', 1.5));
    const sun = new THREE.DirectionalLight('#ffe2ae', 2.4);
    sun.position.set(4, 9, 6);
    scene.add(sun);
    const dice = makeDice();
    scene.add(dice.root);
    let turn = 0;
    Math.random = () => ((luck * 0.0719 + (turn += 1) * 0.391) % 1);
    void dice.throw(values, skin);
    for (let t = 0; t < stop; t += 1 / 120) dice.update(t, 1 / 120);
    const [x, y] = [(k % 3) * w, k < 3 ? h : 0];
    renderer.setViewport(x, y, w - 4, h - 4);
    renderer.setScissor(x, y, w - 4, h - 4);
    renderer.render(scene, eye);
  });
  note.textContent = `${skin} ${values.join(' + ')} at ${times.join(', ')} s`;
}

/** Keeps throws that end neatly, last between 1.05 and 1.75 seconds, and nearly stop before the last fall. */
function find(count: 1 | 2): void {
  const found: { seed: number; slow: number }[] = [];
  let seed = Number(ask.get('from') ?? 1);
  const look = (): void => {
    const until = performance.now() + 200;
    while (performance.now() < until) {
      seed += 1;
      const roll = simulate(seed, count);
      if (!roll) continue;
      const end = Math.max(...roll.rest);
      const last = roll.frames[roll.frames.length - 1];
      if (end < 1.05 || end > 1.75 || bestTurn(last).skew > 12) continue;
      if (count === 2) {
        const apart = Math.hypot(last[0].p[0] - last[1].p[0], last[0].p[2] - last[1].p[2]);
        if (apart < 2 || apart > 3 || !roll.hits.some(({ knock }) => knock)) continue;
      }
      const tip = Math.max(...roll.tip);
      const die = roll.tip.indexOf(tip);
      const middle = Math.round(tip / roll.step);
      let slow = 99;
      for (let i = middle - 30; i < middle + 5; i += 1) {
        const [a, b] = [roll.frames[i - 1][die].q, roll.frames[i + 1][die].q];
        slow = Math.min(slow, Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]))) / roll.step);
      }
      if (slow < 3) found.push({ seed, slow });
    }
    found.sort((a, b) => a.slow - b.slow);
    note.textContent = `looked at ${seed}\n${found.slice(0, 40).map((item) => `${item.seed} (${item.slow.toFixed(1)})`).join('\n')}`;
    setTimeout(look);
  };
  look();
}
