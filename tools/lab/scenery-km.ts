// ?board=karachi-sahil &low=1 &shape=rectangle &eye=x,y,z &to=x,y,z &fov=40 &at=<seconds> &marks=1 (tap targets) &bare=1 (no buildings)
import * as THREE from 'three';
import { roadOf, type BoardShape } from '../../src/content/boards';
import { isPlaceTile, ROAD_HALF } from '../../src/content/road';
import { karachi } from '../../src/three/scenery/karachi';
import { multan } from '../../src/three/scenery/multan';

const ask = new URLSearchParams(location.search);
const board = ask.get('board') ?? 'karachi-sahil';
const spot = (name: string, other: number[]): THREE.Vector3 => new THREE.Vector3(...((ask.get(name)?.split(',').map(Number) ?? other) as [number, number, number]));
const canvas = document.querySelector<HTMLCanvasElement>('#view')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = !ask.has('noshadow');
const scene = new THREE.Scene();
const eye = new THREE.PerspectiveCamera(Number(ask.get('fov') ?? 40), 1, 0.5, 260);
eye.position.copy(spot('eye', [0, 34, 30]));
eye.lookAt(spot('to', [0, 0, 1]));

const road = roadOf(board, (ask.get('shape') ?? 'winding') as BoardShape);
const began = performance.now();
const scenery = { ...karachi, ...multan }[board](road, { low: ask.has('low') });
const built = performance.now() - began;
const { look } = scenery;
scene.add(scenery.root);
scene.background = new THREE.Color(look.sky);
scene.fog = new THREE.Fog(look.fog.color, look.fog.near, look.fog.far);
const sun = new THREE.DirectionalLight(look.sun.color, look.sun.power);
sun.position.set(...look.sun.at).normalize().multiplyScalar(60);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 26, bottom: -26, near: 1, far: 130 });
sun.shadow.normalBias = 0.04;
sun.shadow.bias = -0.0006;
scene.add(sun, new THREE.HemisphereLight(look.ambient.sky, look.ambient.ground, look.ambient.power));

// A stand-in for the real board: road, tiles and buildings.
const stand = new THREE.Group();
const ribbon = (half: number, lift: number, color: string) => {
  const points: number[] = [];
  const edge = (i: number, side: number) => {
    const s = road.at(i / 400);
    return [s.x + Math.sin(s.heading) * half * side, s.y + lift, s.z + Math.cos(s.heading) * half * side];
  };
  for (let i = 0; i < 400; i += 1) points.push(...edge(i, 1), ...edge(i + 1, 1), ...edge(i + 1, -1), ...edge(i, 1), ...edge(i + 1, -1), ...edge(i, -1));
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.BufferAttribute(new Float32Array(points), 3));
  shape.computeVertexNormals();
  const mesh = new THREE.Mesh(shape, new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide }));
  mesh.receiveShadow = mesh.castShadow = true;
  stand.add(mesh);
};
ribbon(ROAD_HALF, 0.05, look.road.edge);
ribbon(ROAD_HALF - 0.14, 0.07, look.road.surface);
const tints = ['#e4382b', '#2a5bd7', '#f7a81b', '#1fa35a', '#e5408b'];
road.tiles.forEach((tile, i) => {
  const add = (size: [number, number, number], x: number, y: number, z: number, color: string) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshStandardMaterial({ color }));
    mesh.position.set(x, y, z);
    mesh.rotation.y = tile.heading;
    mesh.castShadow = mesh.receiveShadow = true;
    stand.add(mesh);
  };
  const color = tints[Math.floor(i / 6)];
  add([1.9, 0.06, 1.9], tile.x, tile.y + 0.1, tile.z, isPlaceTile(i) ? '#fff3da' : color);
  if (isPlaceTile(i) && !ask.has('bare')) add([1.5, 0.8 + (i % 3) * 0.7, 1.5], road.plots[i].x, road.plots[i].y + 0.4 + (i % 3) * 0.35, road.plots[i].z, color);
});
scene.add(stand);

if (ask.has('marks')) for (const item of Object.values(scenery.touch)) scene.add(new THREE.BoxHelper(item, '#ff00ff'));

let frames = 0;
let busy = 0;
renderer.setAnimationLoop((ms) => {
  const t = ask.has('at') ? Number(ask.get('at')) : ms / 1000;
  const { clientWidth: width, clientHeight: height } = canvas;
  if (canvas.width !== Math.floor(width * renderer.getPixelRatio())) {
    renderer.setSize(width, height, false);
    eye.aspect = width / height;
    eye.updateProjectionMatrix();
  }
  const start = performance.now();
  scenery.update(t, 1 / 60);
  busy += performance.now() - start;
  frames += 1;
  if (frames % 10 !== 1) { renderer.render(scene, eye); return; }
  // Count the scenery alone, without shadows or the stand-in board.
  stand.visible = false;
  renderer.shadowMap.autoUpdate = false;
  renderer.render(scene, eye);
  const { calls, triangles } = renderer.info.render;
  stand.visible = true;
  renderer.shadowMap.autoUpdate = true;
  renderer.render(scene, eye);
  const ray = new THREE.Raycaster();
  /** Which named thing is under this pixel? */
  const hit = (x: number, y: number) => {
    ray.setFromCamera(new THREE.Vector2((x / width) * 2 - 1, 1 - (y / height) * 2), eye);
    const first = ray.intersectObjects([scenery.root, stand], true)[0]?.object;
    return Object.keys(scenery.touch).find((name) => { let at: THREE.Object3D | null = first ?? null; while (at) { if (at === scenery.touch[name]) return true; at = at.parent; } return false; }) ?? null;
  };
  Object.assign(window, { stats: { board, calls, triangles, built: Math.round(built), update: +(busy / frames).toFixed(3), geometries: renderer.info.memory.geometries, touch: Object.keys(scenery.touch) }, hit, scenery, renderer, scene, eye, THREE });
});
