import * as THREE from 'three';
import { CITY_IDS } from '../../src/content/cities';
import type { CityId } from '../../src/content/types';
import { makeBuilding } from '../../src/three/buildings';
import type { Model } from '../../src/three/contract';

/**
 * All 15 buildings with a road-sized tile beside them.
 * ?city=lahore shows one city large, ?turn=2 looks from another side, ?night=1 dims the sun, ?at=1.5 freezes time.
 */
const ask = new URLSearchParams(location.search);
const canvas = document.querySelector('canvas')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#1d5c58');
const night = ask.has('night');
scene.add(new THREE.HemisphereLight(night ? '#8fb0ff' : '#fff6e0', '#24504c', night ? 0.9 : 1.7));
const sun = new THREE.DirectionalLight(night ? '#9fb4ff' : '#ffe2ae', night ? 1 : 2.8);
sun.position.set(7, 14, 9);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 });
sun.shadow.normalBias = 0.03;
scene.add(sun);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: '#2b7a63' }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const cities = ask.get('city') ? [ask.get('city') as CityId] : CITY_IDS;
const models: Model[] = [];
const lines: string[] = [];
const box = new THREE.Box3();
cities.forEach((city, column) => {
  ([1, 2, 3] as const).forEach((level) => {
    const model = makeBuilding(city, level);
    const spot = cities.length > 1 ? [(column - 2) * 3.5, (3 - level) * 3.2 - 3.4 + (level === 1 ? 0.3 : 0)] : [(level - 2) * 2.7, 0];
    model.root.position.set(spot[0], 0, spot[1]);
    model.root.rotation.y = Number(ask.get('turn') ?? 0);
    scene.add(model.root);
    models.push(model);
    let [triangles, draws, reach] = [0, 0, 0];
    model.root.updateMatrixWorld(true);
    model.root.traverse((item) => {
      if (!(item instanceof THREE.Mesh)) return;
      draws += 1;
      triangles += item.geometry.index!.count / 3;
      const at = item.geometry.getAttribute('position');
      for (let i = 0; i < at.count; i += 1) {
        const p = new THREE.Vector3().fromBufferAttribute(at, i).applyMatrix4(item.matrixWorld).sub(model.root.position);
        reach = Math.max(reach, Math.hypot(p.x, p.z));
      }
    });
    box.setFromObject(model.root);
    lines.push(`${city} ${level}: ${triangles} triangles, ${draws} draws, ${box.max.y.toFixed(2)} high, reach ${reach.toFixed(2)}`);
  });
  if (cities.length === 1) return;
  const tile = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.1, 2.5), new THREE.MeshStandardMaterial({ color: '#39474f' }));
  tile.position.set((column - 2) * 3.5, 0.05, 5.6);
  tile.receiveShadow = true;
  scene.add(tile);
});
Object.assign(globalThis, { stats: lines });
if (ask.has('stats')) document.querySelector('pre')!.textContent = lines.join('\n');

const eye = new THREE.PerspectiveCamera(26, 1, 0.1, 200);
if (cities.length > 1) eye.position.set(0, 21, 25), eye.lookAt(0, 0.4, 0.6);
else eye.position.set(0, 5.2, 12.2), eye.lookAt(0, 0.95, 0);
let last = 0;
renderer.setAnimationLoop((ms) => {
  const now = ask.has('at') ? Number(ask.get('at')) : ms / 1000;
  const { clientWidth: width, clientHeight: height } = canvas;
  renderer.setSize(width, height, false);
  eye.aspect = width / height;
  eye.updateProjectionMatrix();
  models.forEach((model) => model.update?.(now, now - last));
  last = now;
  renderer.render(scene, eye);
});
