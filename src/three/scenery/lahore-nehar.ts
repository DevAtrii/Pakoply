import * as THREE from 'three';
import { isPlaceTile, CITY_TILES, type Road } from '../../content/road';
import type { MakeScenery } from '../contract';
import { BRIGHTS, Clay, COBALT, CREAM, Diorama, INK, LEMON, MARIGOLD, PARROT, pick, RANI, rounded, SKY, TABLE, TEAL, truckTrim, VERMILION, VIOLET, WOOD, type V3, type XZ } from './lahore-kit';
import { awning, beast, bigKite, cricket, flock, flowers, lampPost, nihari, smallKite, thela, tree, umbrella } from './lahore-props';

const WATER = -0.5;
const W = TABLE.wide / 2;

/** Half the width of the canal at each x. It keeps clear of the long sides of the road and passes under the short ones. */
function canal(road: Road, most: number): (x: number) => number {
  const raw = Array.from({ length: TABLE.wide + 1 }, (_, k) => {
    const x = k - W;
    let w = most;
    road.plots.forEach((plot, i) => {
      if (i % CITY_TILES && Math.abs(plot.z) > 2.6 && Math.abs(plot.x - x) < 2) w = Math.min(w, Math.abs(plot.z) - 1.6);
    });
    for (let s = 0; s < 300; s += 1) {
      const spot = road.at(s / 300);
      if (Math.abs(Math.cos(spot.heading)) > 0.6 && Math.abs(spot.z) > 2.6 && Math.abs(spot.x - x) < 1.6) w = Math.min(w, Math.abs(spot.z) - 1.9);
    }
    return Math.max(1.35, w);
  });
  const tight = raw.map((_, k) => Math.min(...raw.slice(Math.max(0, k - 1), k + 2)));
  const smooth = tight.map((_, k) => {
    const near = tight.slice(Math.max(0, k - 2), k + 3);
    return Math.min(tight[k] + 0.15, near.reduce((a, b) => a + b, 0) / near.length);
  });
  return (x) => {
    const at = Math.min(TABLE.wide - 0.001, Math.max(0, x + W));
    const k = Math.floor(at);
    return smooth[k] + (smooth[k + 1] - smooth[k]) * (at - k);
  };
}

/** Green water with drifting ripples that pours over both ends of the table. */
function water(d: Diorama, half: (x: number) => number): void {
  const [p, uv, i]: [number[], number[], number[]] = [[], [], []];
  const rows: { x: number; y: number; w: number; run: number }[] = [];
  const falls = [[0, 0], [0.45, -0.12], [0.85, -0.6], [1.15, -1.7], [1.3, -3.4], [1.4, -5.6]];
  [...falls].reverse().forEach(([out, y]) => rows.push({ x: -W - out, y: WATER + y, w: half(-W), run: -W - out + y * 1.2 }));
  const steps = d.low ? 25 : 50;
  for (let k = 1; k < steps; k += 1) {
    const x = -W + (k / steps) * TABLE.wide;
    rows.push({ x, y: WATER, w: half(x), run: x });
  }
  falls.forEach(([out, y]) => rows.push({ x: W + out, y: WATER + y, w: half(W), run: W + out - y * 1.2 }));
  rows.forEach(({ x, y, w, run }, r) => {
    for (let c = 0; c <= 6; c += 1) {
      const s = c / 3 - 1;
      p.push(x, y, s * (w + 0.12));
      uv.push(run, s * w);
      if (r && c) i.push(r * 7 + c - 1, r * 7 + c, r * 7 + c - 8, r * 7 + c, r * 7 + c - 7, r * 7 + c - 8);
    }
  });
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  shape.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  const edge = rows.flatMap(({ w }) => Array.from({ length: 7 }, (_, c) => (1 - Math.abs(c / 3 - 1)) * w));
  shape.setAttribute('shore', new THREE.Float32BufferAttribute(edge, 1));
  shape.setIndex(i);
  shape.computeVertexNormals();
  const material = d.own(new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide }));
  material.onBeforeCompile = (shader) => {
    shader.uniforms.time = d.clock;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float shore; varying float vShore; varying vec2 vRun; varying float vFall;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvShore = shore; vRun = uv; vFall = -position.y;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float time; varying float vShore; varying vec2 vRun; varying float vFall;')
      .replace('#include <color_fragment>', /* glsl */ `
        float fall = smoothstep(0.6, 1.4, vFall);
        vec2 q = vec2(abs(vRun.x) * 0.9 - time * (0.35 + 1.6 * fall) * (1.0 + 0.0), vRun.y);
        float wave = sin(q.x * 1.7 + sin(q.y * 2.3 + time * 0.5) * 1.5) + sin(q.y * 4.2 + sin(q.x * 1.1 + time * 0.4) * 2.0) * 0.8;
        vec3 deep = vec3(0.03, 0.42, 0.33); vec3 mid = vec3(0.09, 0.62, 0.42); vec3 shine = vec3(0.62, 0.95, 0.68);
        vec3 tone = mix(deep, mid, smoothstep(-0.9, 0.1, wave));
        tone = mix(tone, shine, smoothstep(1.18, 1.3, wave) * 0.85);
        float foam = 1.0 - smoothstep(0.16, 0.24, vShore + 0.09 * sin(vRun.x * 3.0 + time * 1.3) + 0.05 * sin(vRun.x * 7.0 - time));
        float streak = smoothstep(0.35, 0.6, sin(vRun.y * 7.0 + sin(q.x * 0.6) * 0.8)) * fall;
        diffuseColor.rgb *= mix(tone, vec3(0.92, 1.0, 0.96), clamp(foam + streak * 0.8, 0.0, 1.0));`);
  };
  const mesh = new THREE.Mesh(shape, material);
  mesh.receiveShadow = !d.low;
  mesh.frustumCulled = false;
  d.root.add(mesh);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k += 1) d.puffs([s * (W + 1.4), -4.4, (k / 3 - 0.5) * half(W) * 1.6], '#ffffff', 0.5, [s * 0.8, 1.3, 0], 2, 0.4);
}

type Boat = (still: Clay, moves: Clay, d: Diorama) => void;
const hull = (clay: Clay, long: number, color: string, stripe: string): void => {
  clay.at([0, -0.1, 0], 0, 1, () => {
    const x = long / 2;
    for (const s of [-1, 1]) {
      const z = 0.52 * s;
      clay.face([[-x * 0.8, 0, z * 0.6], [x * 0.7, 0, z * 0.6], [x, 0.5, z * 0.55], [-x * 0.95, 0.46, z]], color);
      clay.face([[x * 0.7, 0, z * 0.6], [x * 0.95, 0.1, 0], [x * 1.18, 0.62, 0], [x, 0.5, z * 0.55]], color);
      clay.face([[-x * 0.95, 0.46, z], [x, 0.5, z * 0.55], [x, 0.62, z * 0.6], [-x * 0.95, 0.58, z * 1.06]], stripe);
      clay.face([[x, 0.5, z * 0.55], [x * 1.18, 0.62, 0], [x * 1.2, 0.76, 0], [x, 0.62, z * 0.6]], stripe);
    }
    clay.face([[-x * 0.8, 0, 0.32], [-x * 0.8, 0, -0.32], [-x * 0.95, 0.58, -0.55], [-x * 0.95, 0.58, 0.55]], stripe);
    clay.face([[-x * 0.93, 0.34, 0.5], [x, 0.34, 0.27], [x, 0.34, -0.27], [-x * 0.93, 0.34, -0.5]], '#ffd9a0');
  });
};
const swanNeck = (clay: Clay, x: number, tone: string, beak: string): void => {
  const path: V3[] = [[x, 0.4, 0], [x + 0.34, 0.8, 0], [x + 0.28, 1.25, 0], [x + 0.06, 1.62, 0], [x + 0.2, 1.92, 0]];
  for (let k = 1; k < path.length; k += 1) clay.rod(path[k - 1], path[k], 0.2 - k * 0.022, tone, 6, 0.18 - k * 0.02);
  clay.ball([0.21, 0.16, 0.16], tone, [x + 0.28, 1.98, 0], 7, 5);
  clay.tube(0, 0.085, 0.3, beak, [x + 0.42, 1.97, 0], 5, [0, 0, -Math.PI / 2 - 0.2]);
  for (const z of [-0.13, 0.13]) clay.ball(0.035, INK, [x + 0.36, 2.04, z], 4, 3);
};
const BOATS: Boat[] = [
  // A swan with flower garlands.
  (c, moves, d) => {
    hull(c, 2.7, '#ffffff', RANI);
    swanNeck(c, 1.05, '#ffffff', MARIGOLD);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k += 1) c.ball([0.55 - k * 0.1, 0.3, 0.09], k % 2 ? '#ffd3e6' : '#ffffff', [-0.35 - k * 0.24, 0.42 + k * 0.16, s * (0.58 + k * 0.03)], 7, 4, [0, 0, 0.4]);
    for (let k = 0; k < 9; k += 1) c.ball(0.09, k % 2 ? MARIGOLD : RANI, [1.2 + Math.cos(k * 0.7) * 0.24, 0.88 + Math.sin(k * 0.7) * 0.08, Math.sin(k * 0.7) * 0.24], 5, 3);
    d.person([-0.1, 0.42, 0.05], { sit: true, turn: 1.3, shirt: RANI, head: 'scarf', arms: 'wave' }, { solid: c, live: moves });
    d.person([-0.75, 0.42, 0], { sit: true, turn: 1.3, shirt: COBALT, arms: 'front' }, { solid: c, live: moves });
  },
  // Painted like a truck, with a tasselled roof.
  (c, moves, d) => {
    hull(c, 3, VERMILION, LEMON);
    for (const x of [-0.95, 0.65]) for (const z of [-0.4, 0.4]) c.tube(0.04, 0.04, 1.3, TEAL, [x, 0.3, z], 4);
    c.at([-0.15, 0, 0], Math.PI / 2, 1, () => awning(c, 1.1, 1.05, 2, 1.6, [LEMON, RANI, TEAL, CREAM], 0.52));
    c.at([-0.15, 0, 0], -Math.PI / 2, 1, () => awning(c, 1.1, 1.05, 2, 1.6, [LEMON, RANI, TEAL, CREAM], 0.52));
    for (let k = 0; k < 5; k += 1) for (const s of [-1, 1]) c.tube(0.13, 0.13, 0.03, k % 2 ? CREAM : MARIGOLD, [-0.95 + k * 0.44, 0.24, s * 0.43], 6, [s * Math.PI / 2, 0, 0]);
    d.person([1, 0.36, 0], { turn: 1.4, shirt: PARROT, arms: 'front', head: 'turban' }, { solid: c, live: moves });
    d.person([-0.2, 0.42, 0.12], { sit: true, turn: 0.2, arms: 'wave' }, { solid: c, live: moves });
  },
  // A peacock with its tail spread.
  (c, moves, d) => {
    hull(c, 2.7, COBALT, '#35d0b8');
    swanNeck(c, 1.05, '#2f6be8', MARIGOLD);
    for (let k = 0; k < 9; k += 1) {
      const a = ((k - 4) / 4) * 1.35;
      const tip: V3 = [-1.45, 0.62 + Math.cos(a) * 1.25, Math.sin(a) * 1.25];
      c.rod([-1.15, 0.45, 0], tip, 0.05, '#1fa37a', 4, 0.13);
      c.ball([0.07, 0.24, 0.24], k % 2 ? '#35d08a' : '#22b8a8', tip, 7, 4);
      c.ball([0.1, 0.13, 0.13], k % 2 ? MARIGOLD : LEMON, tip, 6, 3);
      c.ball([0.13, 0.06, 0.06], COBALT, tip, 5, 3);
    }
    d.person([0, 0.42, 0], { sit: true, turn: 1.2, shirt: LEMON, arms: 'wave' }, { solid: c, live: moves });
  },
  // An open lotus.
  (c, moves, d) => {
    c.tube(1, 0.7, 0.42, PARROT, [0, -0.1, 0], 10, 0, '#8be36b');
    for (let ring = 0; ring < 2; ring += 1) for (let k = 0; k < 9; k += 1) {
      const a = ((k + ring * 0.5) / 9) * Math.PI * 2;
      const [r, h] = ring ? [0.86, 0.95] : [1.3, 0.7];
      const [ca, sa] = [Math.cos(a), Math.sin(a)];
      const side = 0.33;
      c.face([[ca * 0.6, 0.28, sa * 0.6], [ca * r * 0.85 - sa * side, 0.28 + h * 0.4, sa * r * 0.85 + ca * side], [ca * r, 0.28 + h, sa * r], [ca * r * 0.85 + sa * side, 0.28 + h * 0.4, sa * r * 0.85 - ca * side]], ring ? '#ffb3d4' : RANI);
    }
    d.person([0, 0.3, 0], { shirt: MARIGOLD, arms: 'up', hop: 0.12, speed: 3 }, { solid: c, live: moves });
  },
];

/** Nehar Kinare: a bright morning by the canal. */
export const nehar: MakeScenery = (road, { low }) => {
  const d = new Diorama(road, low, 23);
  const { pen, rand, spots, solid, live } = d;
  const boxy = road.plots.some((plot, i) => i % CITY_TILES && Math.abs(plot.z) < 2.6);
  const half = canal(road, boxy ? 3.5 : 3.7);

  // Mown lawn in two greens with daisies.
  d.fill('#7ddb58');
  pen.save();
  pen.rotate(-0.5);
  pen.fillStyle = '#93e668';
  for (let k = -24; k < 24; k += 2) pen.fillRect(k * 1.5, -40, 1.5, 80);
  pen.restore();
  for (let k = 0; k < 900; k += 1) {
    pen.fillStyle = pick(rand, ['#5fc548', '#b3f282', '#6fd050']);
    pen.fillRect((rand() - 0.5) * 50, (rand() - 0.5) * 32, 0.05, 0.22);
  }
  for (let k = 0; k < 240; k += 1) d.disc((rand() - 0.5) * 50, (rand() - 0.5) * 32, 0.07, pick(rand, ['#ffffff', LEMON, '#ffb8dc']));
  // A promenade along both banks.
  for (const s of [-1, 1]) for (const [extra, tone] of [[1.05, '#ff9db4'], [0.9, '#ffe7b8']] as const) {
    pen.fillStyle = tone;
    pen.beginPath();
    for (let x = -W; x <= W; x += 0.5) pen.lineTo(x, s * (half(x) + extra));
    pen.lineTo(W, 0);
    pen.lineTo(-W, 0);
    pen.fill();
  }
  d.verge(1.95, '#ffe7b8');
  d.verge(1.95, '#ff9db4', [0.55, 0.55]);
  d.verge(1.62, '#ffe7b8');
  d.plots('#fff1c9', RANI);

  const north: XZ[] = rounded(TABLE.wide, TABLE.deep, 3.2).filter(([, z]) => z < 0);
  const south: XZ[] = rounded(TABLE.wide, TABLE.deep, 3.2).filter(([, z]) => z > 0);
  const steps = low ? 25 : 50;
  const bank = (s: number, back: boolean): XZ[] => Array.from({ length: steps + 1 }, (_, k): XZ => {
    const x = -W + ((back ? steps - k : k) / steps) * TABLE.wide;
    return [x, s * half(x)];
  });
  d.table(LEMON, truckTrim('#1aa37e', LEMON, RANI, '#ffb8dc'), [[...south, ...bank(1, false)], [...north, ...bank(-1, true)]]);
  water(d, half);
  solid.foot = null;
  for (const s of [-1, 1]) for (let k = 0; k < steps; k += 1) {
    const [a, b] = [bank(s, false)[k], bank(s, false)[k + 1]];
    solid.rod([a[0], -0.02, a[1]], [b[0], -0.02, b[1]], 0.17, k % 2 ? CREAM : VERMILION, low ? 4 : 5);
    solid.face([[a[0], 0, a[1] - s * 0.02], [b[0], 0, b[1] - s * 0.02], [b[0], WATER - 0.2, b[1] - s * 0.02], [a[0], WATER - 0.2, a[1] - s * 0.02]], k % 2 ? '#ffb27a' : '#ff9d6b');
  }

  // Wherever the road or a plot stands over the water, a deck carries it.
  const decks: [number, number, number][] = [];
  for (let k = 0; k < 400; k += 1) {
    const a = road.at(k / 400);
    const b = road.at((k + 1) / 400);
    if (Math.abs(a.z) > half(a.x) + 0.4) continue;
    const nx = (spot: typeof a, side: number): XZ => [spot.x + Math.sin(spot.heading) * side, spot.z + Math.cos(spot.heading) * side];
    const [r, tone] = [2.35, k % 8 < 4 ? '#ffe7b8' : '#ffd79a'];
    const [a1, a2, b1, b2] = [nx(a, r), nx(a, -r), nx(b, r), nx(b, -r)];
    solid.face([[a1[0], -0.03, a1[1]], [b1[0], -0.03, b1[1]], [b2[0], -0.03, b2[1]], [a2[0], -0.03, a2[1]]], tone);
    for (const [p, q] of [[a1, b1], [a2, b2]]) {
      solid.face([[p[0], 0.3, p[1]], [q[0], 0.3, q[1]], [q[0], WATER, q[1]], [p[0], WATER, p[1]]], k % 8 < 4 ? RANI : TEAL);
      solid.rod([p[0], 0.3, p[1]], [q[0], 0.3, q[1]], 0.09, LEMON, 4);
    }
    if (k % 3 === 0) decks.push([a.x, a.z, 2.6]);
  }
  road.plots.forEach((plot, i) => {
    if (i % CITY_TILES === 0 || Math.abs(plot.z) - 1.5 > half(plot.x)) return;
    solid.tube(1.72, 1.55, -WATER + 0.12, '#ffb27a', [plot.x, WATER - 0.15, plot.z], 14, 0, isPlaceTile(i) ? '#fff1c9' : '#ffe7b8');
    for (let k = 0; k < 10; k += 1) solid.tube(0.09, 0.09, 0.2, k % 2 ? RANI : LEMON, [plot.x + Math.cos(k * 0.628) * 1.62, -0.05, plot.z + Math.sin(k * 0.628) * 1.62], 5);
  });
  solid.foot = 0;
  for (let x = -W; x <= W; x += 1) for (let z = -half(x); z <= half(x); z += 0.9) spots.take(x, z, 0.7);
  for (let x = -W; x <= W; x += 0.75) for (const s of [-1, 1]) spots.take(x, s * half(x), 0.4);

  // --- Life on the water ---
  const ends = Math.max(4, Math.min(...decks.map(([x]) => Math.abs(x))) - 3.6 - (boxy ? 1.4 : 0));
  const lane = Math.min(...Array.from({ length: 21 }, (_, k) => half(((k - 10) / 10) * ends))) * 0.47;
  BOATS.slice(0, low ? 3 : 4).forEach((draw, k, all) => {
    const boat = new THREE.Group();
    const [still, moves] = [new Clay(), new Clay()];
    still.foot = moves.foot = null;
    draw(still, moves, d);
    // Passengers sit still here, so that each boat stays one mesh.
    const parts = [still, moves].filter((clay) => clay.triangles).map((clay) => clay.mesh(d.matte));
    parts.forEach((mesh) => {
      mesh.castShadow = !low;
      boat.add(mesh);
    });
    boat.scale.setScalar(boxy ? 1.15 : 0.98);
    d.root.add(boat);
    const long = (ends - lane) * 4 + lane * Math.PI * 2;
    d.every((t) => {
      // There on one side, back on the other, with a half circle at both ends.
      let s = (((t * 0.62 + (k / all.length) * long) % long) + long) % long;
      const straight = (ends - lane) * 2;
      const turn = lane * Math.PI;
      let [x, z, a] = [0, 0, 0];
      if (s < straight) [x, z, a] = [-ends + lane + s, lane, 0];
      else if ((s -= straight) < turn) [x, z, a] = [ends - lane + Math.sin(s / lane) * lane, Math.cos(s / lane) * lane, s / lane];
      else if ((s -= turn) < straight) [x, z, a] = [ends - lane - s, -lane, Math.PI];
      else [x, z, a] = [-ends + lane - Math.sin((s - straight) / lane) * lane, -Math.cos((s - straight) / lane) * lane, Math.PI + (s - straight) / lane];
      boat.position.set(x, WATER + 0.08 + Math.sin(t * 1.6 + k * 2) * 0.05, z);
      boat.rotation.set(Math.sin(t * 1.3 + k) * 0.05, a, Math.sin(t * 1.7 + k * 3) * 0.03);
    });
  });
  // Children take a run, somersault and splash.
  const jumps = low ? 3 : 6;
  for (let k = 0; k < jumps; k += 1) {
    const s = k % 2 ? 1 : -1;
    const x = ((k + 0.5) / jumps - 0.5) * 2 * (ends - 1);
    const edge = half(x);
    solid.box([0.7, 0.08, 1.1], pick(rand, [SKY, LEMON, RANI]), [x, 0.06, s * (edge + 0.1)], 0, CREAM);
    const shirt = pick(rand, [VERMILION, COBALT, MARIGOLD, VIOLET]);
    live.foot = null;
    live.at([x, 0.75, s * (edge + 0.2)], s > 0 ? Math.PI : 0, 1.05, () =>
      live.moving({ mode: 'ride', slide: [0, -1.3, Math.min(1.7, edge * 0.55)], lift: 1.2, speed: 0.36, phase: k * 0.37, axis: [1, 0, 0], swing: Math.PI * 2 }, () => {
        live.ball([0.15, 0.17, 0.15], '#c98a5b', [0, 0.32, 0], 6, 4);
        live.ball([0.16, 0.1, 0.16], INK, [0, 0.42, -0.02], 6, 3);
        live.tube(0.11, 0.14, 0.24, '#c98a5b', [0, -0.05, 0], 5);
        live.tube(0.15, 0.18, 0.2, shirt, [0, -0.24, 0], 5);
        for (const q of [-1, 1]) {
          live.rod([q * 0.1, 0.16, 0], [q * 0.36, 0.34, 0], 0.045, '#c98a5b', 4);
          live.rod([q * 0.08, -0.2, 0], [q * 0.17, -0.48, 0.08], 0.055, '#c98a5b', 4);
        }
      }),
    );
    for (let j = 0; j < 7; j += 1) {
      const a = (j / 7) * Math.PI * 2;
      live.at([x, WATER, s * (edge + 0.2) - s * Math.min(1.7, edge * 0.55) * 1.05], 0, 1, () => live.moving({ mode: 'puff', slide: [Math.cos(a) * 0.7, 0.05, Math.sin(a) * 0.7], lift: 0.75, speed: 0.36, phase: k * 0.37 + 0.12 }, () => live.ball(0.13, '#f2fffb', [0, 0, 0], 5, 3)));
    }
    live.foot = 0;
    d.person([x + 0.8, 0, s * (edge + 0.55)], { turn: s > 0 ? Math.PI : 0, arms: 'wave', hop: 0.18, speed: 6, size: 1.1 });
  }
  for (let k = 0; k < (low ? 5 : 12); k += 1) {
    const x = (rand() - 0.5) * 2 * ends;
    const s = rand() < 0.5 ? -1 : 1;
    const z = s * (half(x) - 0.38);
    solid.foot = null;
    if (k % 3) {
      solid.tube(0.28, 0.28, 0.04, '#2fb35a', [x, WATER, z], 8, 0, '#6fe07a');
      solid.tube(0.17, 0.03, 0.17, pick(rand, [RANI, '#ffffff', '#ffb3d4']), [x + 0.05, WATER + 0.05, z], 6, 0, LEMON);
    } else {
      // Ducks paddle round in small circles.
      live.foot = null;
      live.moving({ pivot: [x, 0, z - s * 0.4], spin: 0.7 * s, speed: 4, lift: 0.02 }, () => {
        live.ball([0.2, 0.13, 0.13], '#ffffff', [x, WATER + 0.08, z], 6, 4);
        live.ball(0.1, k % 2 ? '#23a06a' : LEMON, [x + 0.17, WATER + 0.28, z], 5, 4);
        live.tube(0, 0.05, 0.12, MARIGOLD, [x + 0.25, WATER + 0.27, z], 4, [0, 0, -Math.PI / 2]);
      });
      live.foot = 0;
    }
    solid.foot = 0;
  }

  // --- Life on the lawns ---
  const nihariAt = spots.must(2, (x, z, _room, tall) => -Math.hypot(x + 5, (z - 12) * 1.4) - (tall < 2.6 ? 20 : 0));
  nihari(d, nihariAt.x, nihariAt.z, 0.08, Math.min(1.05, nihariAt.r / 1.75));
  const pitch = spots.must(2.3, (x, z) => (z > 9 ? 0 : -20) - Math.abs(x - 7) * 0.3);
  cricket(d, pitch.x, pitch.z, pitch.r, -0.1);

  const shades = [['#3fc25c', '#6fdc5a', '#2aa866'], ['#ffd23f', '#ffe36b', '#f7b92e'], ['#ff6f61', '#ff8f6b', '#f0453f'], ['#b07cf0', '#c99bff', '#9560e0'], ['#ff8fc0', '#ffb3d4', '#f56aa5']];
  let sown = 0;
  for (let x = -23.2; x <= 23.2; x += low ? 4.2 : 2.45) for (const z of [-14.2, -11.9]) {
    if (spots.room(x, z) < 0.75) continue;
    spots.take(x, z, 0.95);
    tree(d, x + rand() * 0.4, z, (z < -13 ? 1.75 : 1.3) + rand() * 0.35, shades[sown % 3 ? 0 : 1 + (sown % 4)]);
    sown += 1;
  }
  for (const [x, z] of spots.scatter(low ? 3 : 15, 0.85, rand, (x, z, tall) => tall > 2.2 && (z < 6 || Math.abs(x) > 20))) {
    tree(d, x, z, Math.min(1.5, spots.tallest(x, z, 0.8) / 2.1), shades[sown % 3 ? 0 : 1 + (sown % 4)]);
    sown += 1;
  }
  const picnics = spots.scatter(low ? 2 : 6, 1.45, rand, (_x, z) => z > -3);
  picnics.forEach(([x, z], k) => {
    const tone = BRIGHTS[(k * 3) % 8];
    pen.save();
    pen.translate(x, z);
    pen.rotate(rand() * 0.8 - 0.4);
    for (let a = 0; a < 6; a += 1) for (let b = 0; b < 6; b += 1) {
      pen.fillStyle = (a + b) % 2 ? tone : CREAM;
      pen.fillRect(-1.05 + a * 0.35, -1.05 + b * 0.35, 0.36, 0.36);
    }
    pen.restore();
    solid.box([0.46, 0.28, 0.32], '#e8a050', [x + 0.1, 0, z], 0.4, WOOD);
    solid.tube(0.09, 0.11, 0.34, VERMILION, [x - 0.4, 0, z + 0.05], 6, 0, CREAM);
    solid.ball([0.24, 0.2, 0.2], '#2fae4f', [x + 0.42, 0.14, z + 0.4], 7, 5);
    solid.tube(0.2, 0.14, 0.06, SKY, [x - 0.1, 0, z + 0.5], 8, 0, MARIGOLD);
    for (let p = 0; p < 4; p += 1) d.person([x + Math.sin(p * 1.57 + 0.6) * 0.98, 0, z + Math.cos(p * 1.57 + 0.6) * 0.98], { sit: true, turn: p * 1.57 + 0.6 + Math.PI, arms: p % 2 ? 'front' : 'wave' });
    if (k % 2) {
      solid.tube(0.035, 0.035, 1.75, CREAM, [x + 0.95, 0, z - 0.95], 4);
      umbrella(solid, [x + 0.95, 1.65, z - 0.95], 1, [BRIGHTS[k % 8], CREAM]);
    }
  });
  for (const [x, z] of spots.scatter(low ? 2 : 4, 1, rand)) thela(d, x, z, rand() - 0.5, pick(rand, [[RANI, '#ffb3d4', CREAM], [MARIGOLD, VERMILION], [PARROT, LEMON]]), pick(rand, [[COBALT, CREAM], [RANI, LEMON], [TEAL, CREAM]]));
  for (const [x, z] of spots.scatter(low ? 3 : 18, 0.7, rand)) flowers(d, x, z, 0.72, pick(rand, [[RANI, '#ffb3d4'], [VERMILION, MARIGOLD], [LEMON, '#ffffff'], [VIOLET, '#ffb3f0']]), 12);
  const lamps: V3[] = [];
  for (const [x, z] of spots.scatter(low ? 20 : 40, 0.25, rand, (x, z) => Math.abs(Math.abs(z) - half(x) - 0.9) < 0.6 && lamps.every((other) => Math.hypot(other[0] - x, other[2] - z) > 4))) {
    if (lamps.length < (low ? 5 : 10) && lamps.every((other) => Math.hypot(other[0] - x, other[2] - z) > 4)) lamps.push(lampPost(d, x, z, 2.1, COBALT, '#fff0b0'));
  }
  lamps.sort((a, b) => a[0] - b[0]).forEach((a, k) => {
    const next = lamps.slice(k + 1).find((b) => Math.sign(b[2]) === Math.sign(a[2]) && b[0] - a[0] < 11);
    if (next) d.bunting(a, next, 0.55);
  });
  for (const [x, z] of spots.scatter(low ? 1 : 3, 0.7, rand)) beast(solid, [x, 0, z], rand() * 6, 1.35, '#5b4f94', 'buffalo', '#7d70b8');
  for (const [x, z] of spots.scatter(low ? 2 : 5, 0.95, rand)) d.person([x, 0, z], { walk: 0.7, hop: 0.15, speed: 7, turn: rand() * 6, size: 1.1 });
  for (const [x, z] of spots.scatter(low ? 6 : 20, 0.34, rand)) {
    d.soft(x, z, 0.45);
    d.person([x, 0, z], { turn: rand() * 6, arms: pick(rand, ['down', 'wave', 'front', 'up'] as const), hop: rand() < 0.3 ? 0.14 : 0 });
  }

  const flyer = spots.must(0.5, (x, z) => -Math.hypot(x - 14, z + 6), 0.3);
  d.person([flyer.x, 0, flyer.z], { arms: 'up', shirt: LEMON });
  bigKite(d, [9, 7.4, -9], [flyer.x, 1.4, flyer.z]);
  ([[-13, 8, -11], [-20, 7, -7], [20, 8, -10]] as V3[]).forEach((at, k) => smallKite(d, at, [RANI, PARROT, VIOLET][k], [LEMON, CREAM, MARIGOLD][k], 0.7));
  flock(d, [-3, 5.4, -10], 4, low ? 5 : 9);

  d.sky({ top: '#2fa3ee', horizon: '#e2f9ff', low: '#58c9f0', clouds: '#ffffff' });
  return d.finish({
    sky: '#58c9f0',
    fog: { color: '#c8f2ff', near: 60, far: 160 },
    sun: { color: '#fff2c4', power: 2.7, at: [12, 18, 10] },
    ambient: { sky: '#e6f8ff', ground: '#8fd07a', power: 1.9 },
    road: { surface: '#4c62b8', edge: '#fff3da', line: '#ffdf4d' },
  });
};
