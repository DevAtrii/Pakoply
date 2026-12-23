import * as THREE from 'three';
import { RATE } from '../content/motion';
import type { VehicleId } from '../content/vehicles';

/**
 * The 12 markers, modelled in code. Every one faces +X, stands on y = 0 and is about 2 units long.
 * `update` runs its own movement. The board only moves `root`, so the two never fight.
 */
export interface Vehicle3D {
  root: THREE.Group;
  /** @param go 0 when parked, 1 at full speed */
  update(time: number, go: number, dt: number): void;
}

type V3 = [number, number, number];
type Animate = (t: number, go: number, dt: number) => void;

const INK = '#14110f';
const CREAM = '#fff3da';
const MARIGOLD = '#f7a81b';
const VERMILION = '#e4382b';
const PARROT = '#1fa35a';
const COBALT = '#2a5bd7';
const RANI = '#e5408b';
const WOOD = '#a9673a';
const DARKWOOD = '#5a2f17';
const STEEL = '#c3ccd4';
const GLASS = '#bfe6ff';

const materials = new Map<string, THREE.MeshStandardMaterial>();
function paint(color: string, metal = 0): THREE.MeshStandardMaterial {
  const key = `${color}/${metal}`;
  let material = materials.get(key);
  if (!material) {
    material = new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: metal ? 0.32 : 0.62, flatShading: true });
    materials.set(key, material);
  }
  return material;
}

function put(parent: THREE.Object3D, shape: THREE.BufferGeometry, color: string, at: V3, turn: V3 = [0, 0, 0], metal = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(shape, paint(color, metal));
  mesh.position.set(...at);
  mesh.rotation.set(...turn);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}
const box = (parent: THREE.Object3D, size: V3, color: string, at: V3, turn?: V3, metal?: number) =>
  put(parent, new THREE.BoxGeometry(...size), color, at, turn, metal);
const tube = (parent: THREE.Object3D, top: number, bottom: number, height: number, color: string, at: V3, turn?: V3, metal?: number, sides = 10) =>
  put(parent, new THREE.CylinderGeometry(top, bottom, height, sides), color, at, turn, metal);
const ball = (parent: THREE.Object3D, radius: number, color: string, at: V3, detail = 1) =>
  put(parent, new THREE.IcosahedronGeometry(radius, detail), color, at);

function group(parent: THREE.Object3D, at: V3 = [0, 0, 0]): THREE.Group {
  const made = new THREE.Group();
  made.position.set(...at);
  parent.add(made);
  return made;
}

/** A side outline given real thickness, like a cut-out toy. */
function cut(parent: THREE.Object3D, outline: [number, number][], depth: number, color: string, z = 0): THREE.Mesh {
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
  const solid = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1 });
  solid.translate(0, 0, -depth / 2);
  return put(parent, solid, color, [0, 0, z]);
}

function lathe(parent: THREE.Object3D, profile: [number, number][], color: string, at: V3 = [0, 0, 0], metal = 0): THREE.Mesh {
  return put(parent, new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 18), color, at, [0, 0, 0], metal);
}

function wheel(parent: THREE.Object3D, radius: number, width: number, at: V3, hub = MARIGOLD): THREE.Group {
  const spin = group(parent, at);
  tube(spin, radius, radius, width, INK, [0, 0, 0], [Math.PI / 2, 0, 0], 0, 16);
  tube(spin, radius * 0.55, radius * 0.55, width + 0.03, hub, [0, 0, 0], [Math.PI / 2, 0, 0], 0, 6);
  return spin;
}
const roll = (wheels: THREE.Object3D[], amount: number) => wheels.forEach((item) => (item.rotation.z -= amount));

/** Smoke, steam or splashes. Shrinks away instead of fading, which is cheaper on weak TVs. */
function puffs(parent: THREE.Object3D, color: string, from: V3, drift: V3, size: number, count = 7): (dt: number, on: boolean) => void {
  const dots = Array.from({ length: count }, (_, index) => {
    const mesh = ball(parent, size, color, from, 0);
    mesh.castShadow = false;
    mesh.visible = false;
    return { mesh, age: -index / count, side: Math.sin(index * 2.4) };
  });
  return (dt, on) => {
    for (const dot of dots) {
      dot.age += dt * 1.5;
      if (dot.age >= 1) dot.age = on ? 0 : 1;
      const live = dot.age >= 0 && dot.age < 1 && (on || dot.mesh.visible);
      dot.mesh.visible = live;
      if (!live) continue;
      dot.mesh.position.set(from[0] + drift[0] * dot.age, from[1] + drift[1] * dot.age, from[2] + drift[2] * dot.age + dot.side * 0.18 * dot.age);
      dot.mesh.scale.setScalar(Math.sin(Math.PI * Math.min(1, dot.age + 0.15)) * (0.6 + dot.age));
    }
  };
}

interface Animal {
  body: THREE.Group;
  head: THREE.Group;
  tail: THREE.Group;
  /** Front left, front right, back left, back right. Each swings from the hip. */
  legs: THREE.Group[];
}
function animal(parent: THREE.Object3D, coat: string, hoof: string, at: V3, scale = 1): Animal {
  const body = group(parent, at);
  body.scale.setScalar(scale);
  cut(body, [[-0.42, 0.62], [0.36, 0.6], [0.46, 0.82], [0.34, 1], [-0.38, 0.98], [-0.5, 0.86]], 0.3, coat);
  const head = group(body, [0.4, 0.92, 0]);
  cut(head, [[-0.12, -0.12], [0.12, -0.1], [0.32, 0.4], [0.12, 0.5]], 0.16, coat);
  cut(head, [[0.08, 0.32], [0.52, 0.18], [0.56, 0.34], [0.3, 0.58], [0.1, 0.56]], 0.18, coat);
  for (const z of [-0.12, 0.12]) ball(head, 0.035, INK, [0.32, 0.44, z], 0);
  const tail = group(body, [-0.48, 0.9, 0]);
  box(tail, [0.07, 0.42, 0.07], hoof, [-0.06, -0.2, 0], [0, 0, -0.25]);
  const legs = ([[0.3, 0.13], [0.3, -0.13], [-0.34, 0.13], [-0.34, -0.13]] as const).map(([x, z]) => {
    const leg = group(body, [x, 0.68, z]);
    box(leg, [0.12, 0.6, 0.1], coat, [0, -0.28, 0]);
    box(leg, [0.14, 0.1, 0.12], hoof, [0.01, -0.62, 0]);
    return leg;
  });
  return { body, head, tail, legs };
}

const builders: Record<VehicleId, (body: THREE.Group) => Animate> = {
  /** Leans from side to side as if cutting through traffic, engine buzzing. */
  rickshaw(body) {
    cut(body, [[-0.95, 0.28], [0.7, 0.28], [1, 0.55], [0.7, 0.92], [-0.95, 0.92]], 0.86, PARROT);
    cut(body, [[-0.98, 0.94], [0.62, 0.94], [0.46, 1.44], [0.2, 1.58], [-0.78, 1.58], [-0.98, 1.4]], 0.9, MARIGOLD);
    for (const z of [-0.485, 0.485]) {
      box(body, [0.72, 0.36, 0.03], INK, [-0.36, 1.18, z]);
      box(body, [1.55, 0.09, 0.03], VERMILION, [-0.15, 0.5, z]);
      for (const x of [-0.7, -0.36, -0.02]) put(body, new THREE.ConeGeometry(0.08, 0.02, 6), RANI, [x, 0.73, z], [Math.PI / 2, 0, 0]);
    }
    box(body, [0.03, 0.4, 0.68], GLASS, [0.6, 1.19, 0], [0, 0, 0.3]);
    ball(body, 0.1, CREAM, [1, 0.62, 0]);
    const wheels = [wheel(body, 0.24, 0.12, [-0.6, 0.24, 0.42]), wheel(body, 0.24, 0.12, [-0.6, 0.24, -0.42]), wheel(body, 0.24, 0.12, [0.72, 0.24, 0])];
    const smoke = puffs(body, '#9aa5a4', [-1.05, 0.3, 0.2], [-0.7, 0.35, 0], 0.09);
    return (t, go, dt) => {
      body.rotation.x = Math.sin(t * 6.5) * 0.2 * go;
      body.rotation.y = Math.sin(t * 6.5 + 1.2) * 0.13 * go;
      body.position.y = Math.abs(Math.sin(t * 26)) * (0.012 + 0.025 * go);
      roll(wheels, dt * 16 * go);
      smoke(dt, go > 0.2);
    };
  },

  /** The bike tries to lift off while the passenger cabin rattles behind it. */
  chingchi(body) {
    const pivot = group(body, [-0.45, 0.24, 0]);
    const cabin = group(pivot);
    box(cabin, [1.05, 0.34, 0.86], COBALT, [-0.05, 0.28, 0]);
    box(cabin, [1.18, 0.09, 0.98], VERMILION, [-0.05, 1.24, 0]);
    for (const x of [-0.54, 0.44]) for (const z of [-0.4, 0.4]) tube(cabin, 0.03, 0.03, 0.86, CREAM, [x, 0.82, z], undefined, 0.6, 6);
    box(cabin, [0.3, 0.16, 0.8], RANI, [-0.32, 0.52, 0]);
    box(cabin, [0.3, 0.16, 0.8], RANI, [0.24, 0.52, 0]);
    const beads = [-0.45, -0.25, -0.05, 0.15, 0.35].flatMap((x) => [0.49, -0.49].map((z) => {
      const hook = group(cabin, [x, 1.2, z]);
      put(hook, new THREE.ConeGeometry(0.05, 0.15, 5), MARIGOLD, [0, -0.09, 0], [Math.PI, 0, 0]);
      return hook;
    }));
    cut(pivot, [[0.62, 0.28], [1.2, 0.42], [1.16, 0.6], [0.86, 0.66], [0.62, 0.52]], 0.2, RANI);
    tube(pivot, 0.035, 0.035, 0.75, STEEL, [1.28, 0.38, 0], [0, 0, 0.35], 0.6, 6);
    tube(pivot, 0.03, 0.03, 0.56, INK, [1.16, 0.74, 0], [Math.PI / 2, 0, 0], 0, 6);
    ball(pivot, 0.09, CREAM, [1.32, 0.6, 0]);
    const wheels = [wheel(pivot, 0.24, 0.1, [0, 0, 0.44]), wheel(pivot, 0.24, 0.1, [0, 0, -0.44]), wheel(pivot, 0.24, 0.1, [1.4, 0, 0])];
    return (t, go, dt) => {
      pivot.rotation.z = go * Math.max(0, 0.16 + Math.sin(t * 5) * 0.2);
      cabin.rotation.x = Math.sin(t * 19) * 0.05 * go;
      cabin.position.y = Math.abs(Math.sin(t * 15)) * 0.05 * go;
      beads.forEach((bead, index) => (bead.rotation.z = Math.sin(t * 9 + index) * (0.08 + 0.6 * go)));
      roll(wheels, dt * 15 * go);
    };
  },

  /** A proud wheelie the whole way, coughing smoke. */
  phatphati(body) {
    const pivot = group(body, [-0.62, 0.4, 0]);
    const wheels = [wheel(pivot, 0.4, 0.12, [0, 0, 0]), wheel(pivot, 0.4, 0.12, [1.3, 0, 0])];
    cut(pivot, [[0.34, 0.36], [0.92, 0.42], [1, 0.6], [0.72, 0.72], [0.34, 0.6]], 0.24, VERMILION);
    box(pivot, [0.72, 0.12, 0.28], INK, [0.05, 0.6, 0], [0, 0, 0.05]);
    ball(pivot, 0.2, STEEL, [0.55, 0.14, 0]);
    tube(pivot, 0.05, 0.07, 0.95, STEEL, [0.12, 0, 0.2], [0, 0, Math.PI / 2], 0.7, 8);
    for (const z of [-0.1, 0.1]) {
      tube(pivot, 0.03, 0.03, 0.95, STEEL, [1.14, 0.4, z], [0, 0, 0.36], 0.6, 6);
      tube(pivot, 0.03, 0.03, 0.75, STEEL, [0.24, 0.24, z], [0, 0, -0.75], 0.6, 6);
    }
    tube(pivot, 0.03, 0.03, 0.7, INK, [0.94, 0.9, 0], [Math.PI / 2, 0, 0], 0, 6);
    ball(pivot, 0.12, MARIGOLD, [1.1, 0.78, 0]);
    const smoke = puffs(pivot, '#b8bfbe', [-0.4, 0, 0.2], [-0.9, 0.3, 0], 0.13, 9);
    let lift = 0;
    return (t, go, dt) => {
      lift += (go * (0.62 + Math.sin(t * 8) * 0.07) - lift) * Math.min(1, dt * 7);
      pivot.rotation.z = lift;
      body.position.y = Math.abs(Math.sin(t * 22)) * 0.015;
      roll(wheels, dt * 14 * go);
      smoke(dt, go > 0.1);
    };
  },

  /** Heavy and slow, with a big sway and a jingling chain skirt. */
  truck(body) {
    const load = group(body, [0, 0.42, 0]);
    box(load, [1.36, 0.8, 0.96], COBALT, [-0.38, 0.4, 0]);
    cut(load, [[-1.12, 0.82], [0.34, 0.82], [0.5, 1.2], [0.14, 1.36], [-0.38, 1.24], [-0.9, 1.36], [-1.24, 1.2]], 1, MARIGOLD);
    cut(load, [[0.36, 0], [0.98, 0], [1.02, 0.34], [0.8, 0.8], [0.36, 0.8]], 0.92, VERMILION);
    box(load, [0.03, 0.34, 0.76], GLASS, [0.95, 0.56, 0], [0, 0, 0.42]);
    for (const z of [-0.5, 0.5]) {
      [[-0.78, RANI], [-0.38, CREAM], [0.02, RANI]].forEach(([x, color]) => {
        tube(load, 0.17, 0.17, 0.03, color as string, [x as number, 0.42, z], [Math.PI / 2, 0, 0], 0, 8);
        tube(load, 0.07, 0.07, 0.05, MARIGOLD, [x as number, 0.42, z], [Math.PI / 2, 0, 0], 0, 6);
      });
      box(load, [1.36, 0.07, 0.03], PARROT, [-0.38, 0.08, z]);
      box(load, [0.3, 0.26, 0.03], GLASS, [0.62, 0.56, z * 0.96]);
    }
    const chains = Array.from({ length: 9 }, (_, index) => {
      const hook = group(load, [1.04, 0.04, -0.4 + index * 0.1]);
      box(hook, [0.03, 0.22, 0.04], STEEL, [0, -0.12, 0], undefined, 0.7);
      return hook;
    });
    const wheels = [-0.82, -0.32, 0.68].flatMap((x) => [0.42, -0.42].map((z) => wheel(body, 0.27, 0.16, [x, 0.27, z])));
    return (t, go, dt) => {
      load.rotation.x = Math.sin(t * 3.2) * 0.12 * go;
      load.rotation.z = Math.sin(t * 6.4) * 0.03 * go;
      chains.forEach((chain, index) => (chain.rotation.z = Math.sin(t * 8 + index * 0.7) * (0.06 + 0.6 * go)));
      roll(wheels, dt * 11 * go);
    };
  },

  /** Shudders along, bonnet flapping, and hops every time it backfires. */
  gaari(body) {
    const shell = group(body);
    cut(shell, [[-1, 0.3], [1, 0.3], [1.02, 0.6], [0.42, 0.72], [0.12, 1.1], [-0.52, 1.1], [-0.78, 0.74], [-1, 0.7]], 0.84, CREAM);
    for (const z of [-0.46, 0.46]) {
      box(shell, [0.28, 0.24, 0.03], INK, [-0.4, 0.9, z]);
      box(shell, [0.28, 0.24, 0.03], INK, [-0.06, 0.9, z]);
      box(shell, [1.9, 0.08, 0.03], VERMILION, [0, 0.5, z]);
    }
    box(shell, [0.03, 0.4, 0.7], GLASS, [0.31, 0.92, 0], [0, 0, 0.68]);
    box(shell, [0.24, 0.16, 0.86], PARROT, [0.86, 0.42, 0]);
    const bonnet = group(shell, [0.42, 0.76, 0]);
    box(bonnet, [0.56, 0.05, 0.78], '#d9c79c', [0.29, -0.04, 0], [0, 0, -0.17]);
    for (const z of [-0.28, 0.28]) ball(shell, 0.09, MARIGOLD, [1.03, 0.52, z]);
    const wheels = [-0.6, 0.62].flatMap((x) => [0.4, -0.4].map((z) => wheel(body, 0.25, 0.13, [x, 0.25, z], STEEL)));
    const smoke = puffs(body, '#565f5e', [-1.1, 0.3, -0.2], [-0.8, 0.5, 0], 0.15, 8);
    return (t, go, dt) => {
      const beat = (t * RATE.gaari) % 1;
      const bang = beat < 0.28 ? Math.sin((beat / 0.28) * Math.PI) : 0;
      body.position.y = bang * 0.26 * go;
      body.rotation.z = -bang * 0.16 * go;
      shell.rotation.x = Math.sin(t * 34) * (0.012 + 0.025 * go);
      bonnet.rotation.z = (0.15 + Math.abs(Math.sin(t * 9)) * 0.75) * go;
      roll(wheels, dt * 13 * go);
      smoke(dt, go > 0.1);
    };
  },

  /** A smart trot, with the carriage rocking behind the horse. */
  tonga(body) {
    const cart = group(body, [-0.55, 0.46, 0]);
    box(cart, [0.74, 0.14, 0.7], DARKWOOD, [0, 0.1, 0]);
    box(cart, [0.12, 0.36, 0.7], RANI, [-0.3, 0.34, 0]);
    box(cart, [0.5, 0.12, 0.66], RANI, [-0.02, 0.22, 0]);
    put(cart, new THREE.CylinderGeometry(0.44, 0.44, 0.84, 12, 1, false, 0, Math.PI), RANI, [-0.02, 0.78, 0], [Math.PI / 2, 0, Math.PI / 2]).scale.set(1, 1, 0.8);
    for (const z of [-0.36, 0.36]) {
      box(cart, [0.05, 0.6, 0.05], MARIGOLD, [0.36, 0.5, z]);
      box(cart, [1.3, 0.05, 0.05], MARIGOLD, [0.86, 0.14, z * 0.62]);
    }
    const wheels = [-0.44, 0.44].map((z) => {
      const rim = group(body, [-0.55, 0.46, z]);
      put(rim, new THREE.TorusGeometry(0.42, 0.045, 6, 18), MARIGOLD, [0, 0, 0]);
      for (let i = 0; i < 4; i += 1) box(rim, [0.82, 0.05, 0.05], CREAM, [0, 0, 0], [0, 0, (i * Math.PI) / 4]);
      return rim;
    });
    const horse = animal(body, WOOD, DARKWOOD, [0.62, 0, 0], 0.95);
    for (let i = 0; i < 4; i += 1) box(horse.head, [0.07, 0.15, 0.08], DARKWOOD, [-0.06 + i * 0.05, 0.04 + i * 0.14, 0], [0, 0, 0.4]);
    tube(horse.head, 0.015, 0.05, 0.28, VERMILION, [0.2, 0.7, 0], undefined, 0, 6);
    return (t, go, dt) => {
      const step = t * 13;
      horse.legs.forEach((leg, index) => (leg.rotation.z = Math.sin(step + (index === 0 || index === 3 ? 0 : Math.PI)) * 0.75 * go));
      horse.body.position.y = Math.abs(Math.sin(step)) * 0.12 * go;
      horse.head.rotation.z = Math.sin(step * 0.5) * 0.1 * (0.3 + go);
      horse.tail.rotation.z = Math.sin(t * 5) * 0.3 - 0.35 * go;
      cart.rotation.z = Math.sin(step + 0.8) * 0.07 * go;
      roll(wheels, dt * 8 * go);
    };
  },

  /** Keeps stopping to kick, which tips the cart and throws the sacks up. */
  gadha(body) {
    const cart = group(body, [-0.6, 0.3, 0]);
    box(cart, [0.86, 0.1, 0.76], PARROT, [0, 0.2, 0]);
    for (const z of [-0.36, 0.36]) {
      box(cart, [0.86, 0.12, 0.05], MARIGOLD, [0, 0.32, z]);
      box(cart, [1.2, 0.05, 0.05], WOOD, [0.9, 0.2, z * 0.6]);
    }
    const sacks = ([[-0.2, 0.42, 0.14], [0.18, 0.42, -0.12], [0, 0.66, 0]] as V3[]).map((at, index) => ball(cart, 0.23, index === 2 ? RANI : '#d9c79c', at));
    const wheels = [-0.44, 0.44].map((z) => wheel(body, 0.3, 0.1, [-0.6, 0.3, z], VERMILION));
    const donkey = animal(body, '#8b929c', '#3f444b', [0.6, 0, 0], 0.88);
    const ears = [-0.07, 0.07].map((z) => {
      const ear = group(donkey.head, [0.14, 0.52, z]);
      put(ear, new THREE.ConeGeometry(0.06, 0.4, 5), '#8b929c', [-0.02, 0.2, 0]);
      return ear;
    });
    return (t, go, dt) => {
      const beat = (t * RATE.gadha) % 1;
      const kick = beat > 0.62 ? Math.sin(((beat - 0.62) / 0.38) * Math.PI) : 0;
      const walk = beat <= 0.62 ? 1 : 0.15;
      donkey.body.rotation.z = -kick * 0.42 * go;
      donkey.legs.forEach((leg, index) => {
        const stride = Math.sin(t * 11 + (index === 0 || index === 3 ? 0 : Math.PI)) * 0.55 * walk;
        leg.rotation.z = (index > 1 ? stride - kick * 1.5 : stride) * go;
      });
      ears.forEach((ear, index) => (ear.rotation.z = 0.25 + Math.sin(t * 6 + index) * 0.2 + kick * 0.9 * go));
      cart.rotation.z = kick * 0.3 * go;
      sacks.forEach((sack, index) => (sack.position.y = (index === 2 ? 0.66 : 0.42) + kick * (0.25 + index * 0.13) * go));
      roll(wheels, dt * 9 * go * walk);
    };
  },

  /** Ripples like a carpet while the bolster bounces on top. */
  charpai(body) {
    const frame = group(body, [0, 0.62, 0]);
    for (const z of [-0.46, 0.46]) box(frame, [2, 0.1, 0.1], WOOD, [0, 0, z]);
    for (const x of [-0.98, 0.98]) box(frame, [0.1, 0.1, 1], WOOD, [x, 0, 0]);
    const straps = Array.from({ length: 11 }, (_, index) => box(frame, [0.15, 0.05, 0.86], index % 2 ? CREAM : VERMILION, [-0.85 + index * 0.17, 0.03, 0]));
    const legs = [-0.94, 0.94].flatMap((x) => [-0.46, 0.46].map((z) => tube(body, 0.07, 0.045, 0.5, DARKWOOD, [x, 0.42, z], undefined, 0, 8)));
    const wheels = legs.map((leg) => wheel(body, 0.13, 0.08, [leg.position.x, 0.13, leg.position.z]));
    const bolster = group(frame, [-0.68, 0.2, 0]);
    tube(bolster, 0.16, 0.16, 0.8, RANI, [0, 0, 0], [Math.PI / 2, 0, 0], 0, 12);
    for (const z of [-0.42, 0.42]) tube(bolster, 0.1, 0.1, 0.06, MARIGOLD, [0, 0, z], [Math.PI / 2, 0, 0], 0, 8);
    const quilt = box(frame, [0.66, 0.12, 0.9], COBALT, [0.5, 0.12, 0]);
    return (t, go, dt) => {
      straps.forEach((strap, index) => (strap.position.y = 0.03 + Math.sin(t * 10 - index * 0.7) * 0.11 * go));
      const bounce = Math.abs(Math.sin(t * RATE.charpai * Math.PI));
      bolster.position.y = 0.2 + bounce * 0.62 * go;
      bolster.rotation.z = -t * 5 * (go > 0.5 ? 1 : 0);
      quilt.position.y = 0.12 + Math.sin(t * 10 - 5) * 0.1 * go;
      frame.rotation.z = Math.sin(t * 5) * 0.04 * go;
      roll(wheels, dt * 20 * go);
    };
  },

  /** A pair that walks by itself. Each one somersaults and slaps down flat. */
  chappal(body) {
    const pair = [-0.34, 0.34].map((z) => {
      const shoe = group(body, [0, 0.12, z]);
      cut(shoe, [[-0.72, -0.1], [0.62, -0.1], [0.82, 0], [0.62, 0.06], [-0.3, 0.02], [-0.72, 0.1]], 0.4, '#9a5a2e');
      box(shoe, [0.62, 0.05, 0.5], '#c98148', [0.22, 0.2, 0], [0, 0.55, 0.1]);
      box(shoe, [0.62, 0.05, 0.5], '#e39a55', [0.22, 0.24, 0], [0, -0.55, 0.1]);
      box(shoe, [0.12, 0.32, 0.46], '#c98148', [-0.62, 0.2, 0], [0, 0, 0.16]);
      ball(shoe, 0.06, MARIGOLD, [0.22, 0.31, 0], 0);
      return shoe;
    });
    return (t, go) => {
      pair.forEach((shoe, index) => {
        const phase = (t * RATE.chappal + index * 0.5) % 1;
        const air = phase < 0.6 ? phase / 0.6 : 1;
        shoe.position.y = 0.12 + Math.sin(air * Math.PI) * 0.8 * go;
        shoe.position.x = (air < 1 ? -0.24 + air * 0.48 : 0.24 - ((phase - 0.6) / 0.4) * 0.48) * go;
        shoe.rotation.z = go > 0.05 ? -air * Math.PI * 2 * (air < 1 ? 1 : 0) : 0;
      });
    };
  },

  /** Spins like a top, leaning, and sprays water as it goes. */
  lota(body) {
    const lean = group(body);
    const spin = group(lean);
    lathe(spin, [[0, 0.02], [0.3, 0.02], [0.34, 0.1], [0.66, 0.42], [0.7, 0.66], [0.52, 0.94], [0.26, 1.08], [0.24, 1.26], [0.4, 1.4], [0.34, 1.42], [0.18, 1.28]], '#e8b24a', [0, 0, 0], 0.25);
    put(spin, new THREE.TorusGeometry(0.685, 0.035, 6, 20), VERMILION, [0, 0.6, 0], [Math.PI / 2, 0, 0]);
    tube(spin, 0.07, 0.13, 0.72, '#e8b24a', [0.78, 0.92, 0], [0, 0, -0.75], 0.25);
    for (let i = 0; i < 6; i += 1) ball(spin, 0.05, RANI, [Math.cos(i * 1.047) * 0.6, 0.86, Math.sin(i * 1.047) * 0.6], 0);
    const splash = puffs(lean, '#6cc7ff', [0.3, 1.3, 0], [-0.9, 0.35, 0.3], 0.08, 9);
    return (t, go, dt) => {
      spin.rotation.y += dt * 13 * go;
      lean.rotation.x = Math.sin(t * 5) * 0.3 * go;
      lean.rotation.z = Math.cos(t * 5) * 0.3 * go;
      splash(dt, go > 0.15);
    };
  },

  /** Trembles, builds pressure, then rockets up on its own steam. */
  cooker(body) {
    const pot = group(body);
    lathe(pot, [[0, 0.04], [0.54, 0.04], [0.62, 0.12], [0.62, 0.78], [0, 0.78]], STEEL, [0, 0, 0], 0.2);
    lathe(pot, [[0.68, 0.76], [0.68, 0.88], [0.5, 0.98], [0, 1.04]], '#a7b1bb', [0, 0, 0], 0.2);
    put(pot, new THREE.TorusGeometry(0.63, 0.03, 6, 20), VERMILION, [0, 0.36, 0], [Math.PI / 2, 0, 0]);
    box(pot, [0.72, 0.13, 0.17], INK, [-0.98, 0.82, 0]);
    box(pot, [0.22, 0.13, 0.17], INK, [0.74, 0.74, 0]);
    tube(pot, 0.05, 0.05, 0.12, STEEL, [0, 1.08, 0], undefined, 0.6, 8);
    const weight = tube(pot, 0.09, 0.11, 0.2, VERMILION, [0, 1.22, 0], undefined, 0, 8);
    const steam = puffs(pot, '#ffffff', [0, 1.3, 0], [-0.35, 0.95, 0], 0.13, 9);
    const jet = puffs(pot, '#ffffff', [0, 0.02, 0], [0, -0.45, 0], 0.17, 6);
    return (t, go, dt) => {
      const beat = (t * RATE.cooker) % 1;
      const launch = beat > 0.5 ? Math.sin(((beat - 0.5) / 0.5) * Math.PI) : 0;
      const pressure = beat <= 0.5 ? beat * 2 : 0;
      pot.position.set(Math.sin(t * 55) * 0.045 * pressure * go, launch * 0.8 * go, Math.cos(t * 47) * 0.045 * pressure * go);
      pot.scale.set(1 + 0.08 * pressure * go, 1 - 0.1 * pressure * go, 1 + 0.08 * pressure * go);
      weight.position.y = 1.22 + Math.abs(Math.sin(t * 24)) * (0.02 + 0.16 * go);
      weight.rotation.y = t * 9;
      steam(dt, go > 0.1 || t % 4 < 0.6);
      jet(dt, go > 0.1 && launch > 0.05);
    };
  },

  /** Bounds in long mountain leaps, horns first. */
  markhor(body) {
    const goat = animal(body, '#c98148', DARKWOOD, [-0.1, 0, 0], 1.12);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 8; i += 1) {
        const width = 0.11 - i * 0.009;
        box(goat.head, [width, 0.12, width], DARKWOOD, [0.14 - i * 0.05, 0.58 + i * 0.1, side * (0.06 + i * 0.035)], [side * 0.3, i * 0.75, 0.3]);
      }
    }
    put(goat.head, new THREE.ConeGeometry(0.09, 0.42, 5), CREAM, [0.4, 0.04, 0], [Math.PI, 0, 0.15]);
    for (const z of [-0.14, 0.14]) box(goat.head, [0.05, 0.2, 0.05], '#c98148', [0.12, 0.46, z], [z * 7, 0, 0.5]);
    return (t, go) => {
      const phase = (t * RATE.markhor) % 1;
      const air = Math.sin(phase * Math.PI);
      goat.body.position.y = air * 0.95 * go;
      goat.body.rotation.z = Math.cos(phase * Math.PI) * 0.45 * go;
      goat.legs.forEach((leg, index) => (leg.rotation.z = (index < 2 ? 1 : -1) * air * 1.15 * go));
      goat.head.rotation.z = -0.35 * Math.cos(phase * Math.PI) * go + Math.sin(t * 1.6) * 0.06;
      goat.tail.rotation.z = -1.2 + Math.sin(t * 12) * 0.35;
    };
  },
};

export function makeVehicle(id: VehicleId): Vehicle3D {
  const root = new THREE.Group();
  const update = builders[id](group(root));
  update(0, 0, 0);
  return { root, update };
}

/** Frees shapes only. Paint is shared by every vehicle. */
export function disposeVehicle(vehicle: Vehicle3D): void {
  vehicle.root.traverse((item) => item instanceof THREE.Mesh && item.geometry.dispose());
  vehicle.root.removeFromParent();
}

export function addLights(scene: THREE.Scene): void {
  scene.add(new THREE.HemisphereLight('#fff6e0', '#24504c', 1.9));
  const sun = new THREE.DirectionalLight('#ffe2ae', 2.6);
  sun.position.set(3, 6, 5);
  scene.add(sun);
}
