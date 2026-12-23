import '@fontsource/bowlby-one/400.css';
import * as THREE from 'three';
import { boardById, roadOf, type BoardShape } from '../../src/content/boards';
import { CITY_IDS, CITIES } from '../../src/content/cities';
import { isPlaceTile, ROAD_HALF } from '../../src/content/road';
import { SPECIAL_IDS } from '../../src/content/cities';
import { makeGate } from '../../src/three/gates';
import { islamabad } from '../../src/three/scenery/islamabad';
import { makeSpecial } from '../../src/three/specials';

/** ?board=islamabad-dam&low=1&shape=rectangle&t=3 freezes time at 3 s. &eye=x,y,z&aim=x,y,z moves the camera. &bare=1 hides the stand-in blocks. */
const ask = new URLSearchParams(location.search);
const id = boardById(ask.get('board') ?? 'islamabad-margalla').id;
const road = roadOf(id, (ask.get('shape') as BoardShape) ?? 'winding');
const spot = (name: string, normal: [number, number, number]) => (ask.get(name)?.split(',').map(Number) as [number, number, number]) ?? normal;

const canvas = document.querySelector('canvas')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = !ask.has('low');
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const started = performance.now();
const scenery = islamabad[id](road, { low: ask.has('low') });
const built = performance.now() - started;
const { look } = scenery;
scene.background = new THREE.Color(look.sky);
scene.fog = new THREE.Fog(look.fog.color, look.fog.near, look.fog.far);
scene.add(scenery.root, new THREE.HemisphereLight(look.ambient.sky, look.ambient.ground, look.ambient.power));
const sun = new THREE.DirectionalLight(look.sun.color, look.sun.power);
sun.position.set(...look.sun.at).multiplyScalar(2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 24, bottom: -24, near: 1, far: 120 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.03;
scene.add(sun);

const flat = (color: string) => new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide });
const strip = (half: number, lift: number, color: string) => {
  const at: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= 400; i += 1) {
    const p = road.at(i / 400);
    for (const side of [-half, half]) at.push(p.x + Math.sin(p.heading) * side, p.y + lift, p.z + Math.cos(p.heading) * side);
    if (i) index.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i);
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  shape.setIndex(index);
  shape.computeVertexNormals();
  const mesh = new THREE.Mesh(shape, flat(color));
  mesh.receiveShadow = true;
  scene.add(mesh);
};
strip(ROAD_HALF + 0.15, 0.02, look.road.edge);
strip(ROAD_HALF, 0.05, look.road.surface);
strip(0.05, 0.07, look.road.line);
const models: { update?(t: number, dt: number): void }[] = [];
if (!ask.has('bare')) {
  road.tiles.forEach((tile, i) => {
    const color = CITIES[CITY_IDS[Math.floor(i / 6)]].color;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2, 0.06, 2.1), flat(color));
    slab.position.set(tile.x, tile.y + 0.06, tile.z);
    slab.rotation.y = tile.heading;
    scene.add(slab);
    if (!isPlaceTile(i)) {
      const model = i % 6 ? makeSpecial(SPECIAL_IDS[Math.floor(i / 6)]) : makeGate(CITY_IDS[i / 6]);
      const spot = i % 6 ? road.plots[i] : tile;
      model.root.position.set(spot.x, spot.y, spot.z);
      if (i % 6 === 0) model.root.rotation.y = tile.heading;
      scene.add(model.root);
      models.push(model);
      return;
    }
    const plot = road.plots[i];
    const block = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.7, 1.5), flat(color));
    block.position.set(plot.x, plot.y + 0.85, plot.z);
    block.rotation.y = plot.heading;
    block.castShadow = true;
    scene.add(block);
  });
}

const eye = new THREE.PerspectiveCamera(40, 1, 0.5, 400);
eye.position.set(...spot('eye', [0, 34, 30]));
eye.lookAt(...spot('aim', [0, 0, 1]));
let last = 0;
const frames: number[] = [];
renderer.setAnimationLoop((ms) => {
  const now = ask.has('t') ? Number(ask.get('t')) + ms / 1e6 : ms / 1000;
  const dt = Math.min(0.05, now - last);
  last = now;
  const { clientWidth: wide, clientHeight: high } = canvas;
  renderer.setSize(wide, high, false);
  eye.aspect = wide / high;
  // A narrow window steps back until the whole table fits.
  eye.zoom = Math.min(1, eye.aspect / 1.5);
  eye.updateProjectionMatrix();
  const before = performance.now();
  scenery.update(now, dt);
  for (const model of models) model.update?.(now, dt);
  frames.push(performance.now() - before);
  renderer.render(scene, eye);
  const { calls, triangles } = renderer.info.render;
  Object.assign(window, { lab: { calls, triangles, built: Math.round(built), update: frames.slice(-60).reduce((a, b) => a + b, 0) / Math.min(60, frames.length), touch: Object.keys(scenery.touch), scenery } });
});
Object.assign(window, {
  /** Frees the scenery and says what is left on the graphics card. */
  drop: () => {
    const before = { ...renderer.info.memory };
    scenery.dispose();
    renderer.setAnimationLoop(null);
    return { before, after: { ...renderer.info.memory } };
  },
  /** Taps the middle of each touchable the way a player would, and says what was hit and where it is on screen. */
  taps: () => Object.entries(scenery.touch).map(([name, thing]) => {
    const middle = new THREE.Box3().setFromObject(thing).getCenter(new THREE.Vector3()).project(eye);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(middle.x, middle.y), eye);
    return { name, hit: ray.intersectObject(thing, true).length > 0, x: Math.round((middle.x + 1) * 50), y: Math.round((1 - middle.y) * 50) };
  }),
  stats: () => {
    const { scenery: made, ...rest } = (window as unknown as { lab: { scenery: typeof scenery } }).lab;
    let calls = 0;
    let triangles = 0;
    const parts: number[] = [];
    made.root.traverse((item) => {
      if (!(item instanceof THREE.Mesh) || !item.visible) return;
      calls += 1;
      parts.push((item.geometry.index?.count ?? item.geometry.attributes.position.count) / 3);
      triangles += parts.at(-1)!;
    });
    return { ...rest, own: { calls, triangles, parts } };
  },
});
