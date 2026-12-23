import '@fontsource/bowlby-one/400.css';
import * as THREE from 'three';
import { roadOf } from '../../src/content/boards';
import { isPlaceTile, ROAD_HALF } from '../../src/content/road';
import { faisalabad } from '../../src/three/scenery/faisalabad';
import { lahore } from '../../src/three/scenery/lahore';

// ?board=<id>&low=1&shape=rectangle  Also: eye=x,y,z&at=x,y,z for close-ups, only=1 hides the stand-in road, poke=<name> excites one part.
const SCENERY = { ...lahore, ...faisalabad };
const ask = new URLSearchParams(location.search);
const low = ask.has('low');
const road = roadOf(ask.get('board') ?? 'lahore-gali', ask.get('shape') === 'rectangle' ? 'rectangle' : 'winding');
const canvas = document.querySelector('canvas')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = !low;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
// A half-written file somewhere else in the project must not cover the picture.
new MutationObserver(() => document.querySelector('vite-error-overlay')?.remove()).observe(document.body, { childList: true });
const three = (name: string, or: [number, number, number]) => (ask.get(name)?.split(',').map(Number) as [number, number, number]) ?? or;
const eye = new THREE.PerspectiveCamera(40, 1, 0.5, 300);

const started = performance.now();
const scenery = SCENERY[ask.get('board') ?? 'lahore-gali'](road, { low });
const buildMs = Math.round(performance.now() - started);
scene.add(scenery.root);
const { look } = scenery;
scene.background = new THREE.Color(look.sky);
scene.fog = new THREE.Fog(look.fog.color, look.fog.near, look.fog.far);
scene.add(new THREE.HemisphereLight(look.ambient.sky, look.ambient.ground, look.ambient.power));
const sun = new THREE.DirectionalLight(look.sun.color, look.sun.power);
sun.position.set(...look.sun.at).multiplyScalar(2);
sun.castShadow = !low;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0008;
sun.shadow.normalBias = 0.04;
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 24, bottom: -24, near: 1, far: 90 });
scene.add(sun);

const plain = new THREE.Group();
const ribbon = (half: number, y: number, color: string) => {
  const [p, i]: [number[], number[]] = [[], []];
  for (let k = 0; k <= 400; k += 1) {
    const spot = road.at(k / 400);
    const [sx, sz] = [Math.sin(spot.heading) * half, Math.cos(spot.heading) * half];
    p.push(spot.x + sx, spot.y + y, spot.z + sz, spot.x - sx, spot.y + y, spot.z - sz);
    if (k < 400) i.push(k * 2, k * 2 + 2, k * 2 + 1, k * 2 + 1, k * 2 + 2, k * 2 + 3);
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  shape.setIndex(i);
  shape.computeVertexNormals();
  const mesh = new THREE.Mesh(shape, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }));
  mesh.receiveShadow = true;
  plain.add(mesh);
};
ribbon(ROAD_HALF, 0.03, look.road.edge);
ribbon(ROAD_HALF - 0.14, 0.05, look.road.surface);
const cities = ['#e4382b', '#17a3c9', '#f7a81b', '#2a5bd7', '#1fa35a'];
road.tiles.forEach((tile, k) => {
  const color = k % 6 === 0 ? '#ffffff' : cities[Math.floor(k / 6)];
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 1.9), new THREE.MeshLambertMaterial({ color }));
  slab.position.set(tile.x, tile.y + 0.09, tile.z);
  slab.rotation.y = tile.heading;
  plain.add(slab);
  if (!isPlaceTile(k)) return;
  const plot = road.plots[k];
  const house = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.4), new THREE.MeshLambertMaterial({ color }));
  house.position.set(plot.x, plot.y + 0.6, plot.z);
  house.rotation.y = tile.heading;
  house.castShadow = true;
  plain.add(house);
});
scene.add(plain);
const poke = ask.get('poke');

const measure = () => {
  plain.visible = false;
  const shadow = renderer.shadowMap.enabled;
  renderer.shadowMap.enabled = false;
  sun.castShadow = false;
  renderer.render(scene, eye);
  const own = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
  renderer.shadowMap.enabled = shadow;
  sun.castShadow = shadow;
  renderer.render(scene, eye);
  const all = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
  plain.visible = !ask.has('only');
  const parts: Record<string, number> = {};
  scenery.root.traverse((item) => {
    const shape = (item as THREE.Mesh).geometry;
    if (shape && item instanceof THREE.Mesh) parts[`${item.parent === scenery.root ? '' : 'touch '}${item.id}`] = (shape.index?.count ?? shape.attributes.position.count) / 3;
  });
  return { own, withShadows: all, parts, buildMs, touch: Object.keys(scenery.touch), memory: { ...renderer.info.memory } };
};
let last = 0;
let frames = 0;
let slow = 0;
/** Where each tappable part is on the screen, how wide its target is in pixels, and whether a tap there finds it. */
const taps = () =>
  Object.fromEntries(
    Object.entries(scenery.touch).map(([name, thing]) => {
      const ball = new THREE.Sphere();
      thing.updateWorldMatrix(true, true);
      thing.traverse((item) => item instanceof THREE.Mesh && item.geometry instanceof THREE.SphereGeometry && ball.copy(item.geometry.boundingSphere ?? (item.geometry.computeBoundingSphere(), item.geometry.boundingSphere!)).applyMatrix4(item.matrixWorld));
      const at = ball.center.clone().project(eye);
      const ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2(at.x, at.y), eye);
      const wide = Math.round((ball.radius * eye.projectionMatrix.elements[5] * canvas.clientHeight) / ball.center.distanceTo(eye.position));
      return [name, { x: Math.round(((at.x + 1) / 2) * canvas.clientWidth), y: Math.round(((1 - at.y) / 2) * canvas.clientHeight), wide, found: ray.intersectObject(thing, true).length > 0 }];
    }),
  );
/** What is left in memory after the board is thrown away. */
const drop = () => {
  const before = { ...renderer.info.memory };
  scenery.dispose();
  return { before, after: { ...renderer.info.memory } };
};
const lab = { taps, drop, info: null as unknown, fps: 0, cpuMs: 0, scenery, eye, scene, renderer, measure };
Object.assign(window, { lab });
renderer.setAnimationLoop((ms) => {
  const now = ms / 1000;
  const dt = Math.min(0.05, now - last);
  last = now;
  const { clientWidth: w, clientHeight: h } = canvas;
  renderer.setSize(w, h, false);
  eye.aspect = w / h;
  // Narrow screens stand further back so that the whole table stays in view.
  const back = Math.max(1, 1.55 / eye.aspect);
  const [x, y, z] = three('eye', [0, 34 * back, 1 + 29 * back]);
  eye.position.set(x, y, z);
  eye.lookAt(...three('at', [0, 0, 1]));
  eye.updateProjectionMatrix();
  if (poke && frames % 60 === 0) (scenery.touch[poke].userData.poke as () => void)?.();
  const before = performance.now();
  scenery.update(now, dt);
  slow += performance.now() - before;
  renderer.render(scene, eye);
  frames += 1;
  if (frames === 3) console.log((lab.info = measure()));
  lab.fps = Math.round(1 / Math.max(0.001, dt));
  lab.cpuMs = slow / frames;
});
