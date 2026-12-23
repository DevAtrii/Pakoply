import * as THREE from 'three';
import { isPlaceTile, type Road } from '../../content/road';
import { chance, clock, type Kit, type V3 } from './islamabad-kit';

export interface Ground { x: number; z: number }
type Score = (x: number, z: number) => number;

const CELL = 0.6;
const [LEFT, RIGHT, BACK, FRONT] = [-34, 34, -26, 17];

/** Knows which ground is still empty, for any road shape. */
export class Plan {
  readonly raised: boolean;
  readonly line: V3[] = [];
  private plots: V3[];
  private taken: { x: number; z: number; r: number }[] = [];
  private spots: { x: number; z: number; room: number }[] = [];

  constructor(readonly road: Road) {
    for (let i = 0; i < 260; i += 1) {
      const spot = road.at(i / 260);
      this.line.push([spot.x, spot.y, spot.z]);
    }
    this.raised = this.line.some(([, y]) => y > 1);
    // Special tiles have a model beside them too, so their plots are kept empty as well.
    this.plots = road.plots.filter((_, i) => isPlaceTile(i) || i % 6 === 3).map(({ x, y, z }) => [x, y, z]);
    // City Gates have their feet on both sides of the road.
    road.tiles.forEach((tile, i) => {
      if (i % 6 === 0) for (const side of [-2.1 * road.size, 2.1 * road.size]) this.take(tile.x + Math.sin(tile.heading) * side, tile.z + Math.cos(tile.heading) * side, 0.8);
    });
    for (let x = LEFT; x <= RIGHT; x += CELL) for (let z = BACK; z <= FRONT; z += CELL) this.spots.push({ x, z, room: this.edge(x, z) });
  }

  /** Distance to the nearest road edge or building plot, before anything else was placed. */
  edge(x: number, z: number): number {
    let road = Infinity;
    for (const [lx, , lz] of this.line) road = Math.min(road, (lx - x) ** 2 + (lz - z) ** 2);
    let plot = Infinity;
    for (const [px, , pz] of this.plots) plot = Math.min(plot, (px - x) ** 2 + (pz - z) ** 2);
    return Math.min(Math.sqrt(road) - this.road.half - 0.3, Math.sqrt(plot) - 1.35);
  }

  /** The biggest circle that still fits here. */
  room(x: number, z: number): number {
    return this.taken.reduce((best, item) => Math.min(best, Math.hypot(item.x - x, item.z - z) - item.r), this.edge(x, z));
  }

  inside(x: number, z: number): boolean {
    let odd = false;
    this.line.forEach(([ax, , az], i) => {
      const [bx, , bz] = this.line[(i + 1) % this.line.length];
      if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) odd = !odd;
    });
    return odd;
  }

  take(x: number, z: number, r: number): void {
    this.taken.push({ x, z, r });
  }

  /** Best empty place for a circle of radius r. Marks it as used. */
  find(r: number, score: Score, keep = r): Ground | null {
    let best: Ground | null = null;
    let top = -Infinity;
    for (const { x, z, room } of this.spots) {
      if (room < r) continue;
      const value = score(x, z);
      if (value <= top || this.room(x, z) < r) continue;
      top = value;
      best = { x, z };
    }
    if (best) this.take(best.x, best.z, keep);
    return best;
  }

  /** True when a whole rectangle is empty. */
  fits(x: number, z: number, wide: number, deep: number): boolean {
    const reach = Math.min(wide, deep) / 2;
    for (let i = 0; i <= 4; i += 1) {
      for (let j = 0; j <= 4; j += 1) {
        const [px, pz] = [x + (i / 4 - 0.5) * wide, z + (j / 4 - 0.5) * deep];
        if (this.room(px, pz) < 0.05) return false;
      }
    }
    return this.room(x, z) > reach * 0.9;
  }

  /** A straight walk of at least this length where people can go up and down. */
  lane(least: number, r: number, score: (from: Ground, to: Ground) => number, seed = 5): [Ground, Ground] | null {
    const random = chance(seed);
    const open = this.spots.filter((spot) => spot.room >= r && this.room(spot.x, spot.z) >= r);
    let best: [Ground, Ground] | null = null;
    let top = -Infinity;
    for (let tries = 0; tries < 700 && open.length; tries += 1) {
      const [a, b] = [open[Math.floor(random() * open.length)], open[Math.floor(random() * open.length)]];
      const long = Math.hypot(a.x - b.x, a.z - b.z);
      if (long < least || long > least * 2.2) continue;
      const value = score(a, b);
      if (value <= top) continue;
      const steps = Math.ceil(long / 0.5);
      let clear = true;
      for (let i = 1; i < steps && clear; i += 1) clear = this.room(a.x + ((b.x - a.x) * i) / steps, a.z + ((b.z - a.z) * i) / steps) >= r;
      if (clear) [top, best] = [value, [a, b]];
    }
    if (best) {
      const [a, b] = best;
      const steps = Math.ceil(Math.hypot(a.x - b.x, a.z - b.z));
      for (let i = 0; i <= steps; i += 1) this.take(a.x + ((b.x - a.x) * i) / steps, a.z + ((b.z - a.z) * i) / steps, r);
    }
    return best;
  }

  /** Scatter up to `count` small things. The closure returns false to refuse a place. */
  scatter(count: number, r: number, seed: number, put: (x: number, z: number, random: () => number) => boolean | void, keep = r): void {
    const random = chance(seed);
    for (let tries = 0, done = 0; tries < count * 9 && done < count; tries += 1) {
      const spot = this.spots[Math.floor(random() * this.spots.length)];
      if (spot.room < r) continue;
      const [x, z] = [spot.x + (random() - 0.5) * CELL, spot.z + (random() - 0.5) * CELL];
      if (this.room(x, z) < r || put(x, z, random) === false) continue;
      if (keep > 0) this.take(x, z, keep);
      done += 1;
    }
  }

  /** The lowest piece of road close by. Ground beneath a steep road stays below this, so it never shows through. */
  under(x: number, z: number, reach = 1.6): number {
    let lowest = Infinity;
    for (const [px, py, pz] of this.line) if ((px - x) ** 2 + (pz - z) ** 2 < (reach + this.road.half * 0.4) ** 2) lowest = Math.min(lowest, py);
    return lowest;
  }

  /** Height of the ground that carries the road and the plots, smoothed between them. */
  roadHeight(x: number, z: number): number {
    let sum = 0;
    let all = 0;
    const count = (points: V3[], flat: number) => {
      for (const [px, py, pz] of points) {
        const away = Math.max(0, Math.hypot(px - x, pz - z) - flat);
        const weight = 1 / (away * away + 0.02) ** 2.5;
        sum += py * weight;
        all += weight;
      }
    };
    count(this.line, 1.5);
    count(this.plots, 1.15);
    return sum / all;
  }
}

/** Grid lines that are close together on the table and wide apart far away. */
function lines(from: number, to: number, step: number, far: number): number[] {
  const made: number[] = [];
  for (let v = from; v <= to + 0.001; v += step) made.push(v);
  for (let gap = step * 1.6, v = from - gap; v > from - far; gap *= 1.55, v -= gap) made.unshift(v);
  for (let gap = step * 1.6, v = to + gap; v < to + far; gap *= 1.55, v += gap) made.push(v);
  return made;
}

/** Faceted ground that fills the picture on all sides. */
export function terrain(kit: Kit, height: Score, color: (x: number, y: number, z: number, steep: number, grain: number) => THREE.Color, step = kit.low ? 1.5 : 0.85, rough = 0.4): THREE.Mesh {
  const xs = lines(-26, 26, step, 60);
  const zs = lines(-17, 16, step, 45);
  const random = chance(11);
  const jog = xs.map((_, i) => zs.map((_, j) => (i && j && i < xs.length - 1 && j < zs.length - 1 ? (random() - 0.5) * step * rough : 0)));
  const spots = xs.map((x, i) => zs.map((z, j): V3 => {
    const [px, pz] = [x + jog[i][j], z + jog[i][zs.length - 1 - j]];
    return [px, height(px, pz), pz];
  }));
  const at: number[] = [];
  const paint: number[] = [];
  const [a, b, c, normal] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const face = (p: V3, q: V3, r: V3) => {
    at.push(...p, ...q, ...r);
    normal.crossVectors(b.set(...q).sub(a.set(...p)), c.set(...r).sub(a)).normalize();
    const shade = color((p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3, (p[2] + q[2] + r[2]) / 3, 1 - normal.y, random());
    for (let i = 0; i < 3; i += 1) paint.push(shade.r, shade.g, shade.b);
  };
  for (let i = 0; i < xs.length - 1; i += 1) {
    for (let j = 0; j < zs.length - 1; j += 1) {
      const [p, q, r, s] = [spots[i][j], spots[i][j + 1], spots[i + 1][j + 1], spots[i + 1][j]];
      if ((i + j) % 2) {
        face(p, q, r);
        face(p, r, s);
      } else {
        face(p, q, s);
        face(q, r, s);
      }
    }
  }
  const shape = kit.own(new THREE.BufferGeometry());
  shape.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  shape.setAttribute('color', new THREE.Float32BufferAttribute(paint, 3));
  shape.computeVertexNormals();
  const mesh = new THREE.Mesh(shape, kit.own(new THREE.MeshLambertMaterial({ vertexColors: true })));
  mesh.receiveShadow = true;
  mesh.raycast = () => {};
  return mesh;
}

export interface WaterLook {
  deep: string;
  light: string;
  foam: string;
  /** Colour of the low sun's shine, and where its path lies. */
  gold?: string;
  goldAt?: number;
  /** Colour towards the back of the board. */
  far?: string;
  clear?: number;
}
/**
 * Water that moves by itself. `flow` on the geometry is: across (-1 to 1), distance along, how steep it falls (0 to 1).
 * Still water has flow 0 everywhere and gets drifting glints instead.
 */
export function water(kit: Kit, shape: THREE.BufferGeometry, look: WaterLook): THREE.Mesh {
  if (!shape.attributes.flow) shape.setAttribute('flow', new THREE.Float32BufferAttribute(new Float32Array(shape.attributes.position.count * 3), 3));
  const material = kit.own(new THREE.MeshLambertMaterial({ transparent: (look.clear ?? 1) < 1, opacity: look.clear ?? 1 }));
  const paint = (color: string) => ({ value: new THREE.Color(color) });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      uClock: clock, uDeep: paint(look.deep), uLight: paint(look.light), uFoam: paint(look.foam), uFar: paint(look.far ?? look.light), uGold: paint(look.gold ?? look.foam),
      uGoldAt: { value: look.goldAt ?? 999 },
    });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 flow;\nvarying vec3 vFlow;\nvarying vec3 vSpot;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFlow = flow;\nvSpot = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uClock, uGoldAt;
        uniform vec3 uDeep, uLight, uFoam, uFar, uGold;
        varying vec3 vFlow, vSpot;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 p = vSpot.xz;
        float t = uClock;
        float shine = 0.;
        vec3 tint;
        if (vFlow.y > 0.) {
          float rush = mix(1.6, 5., vFlow.z);
          float a = sin(vFlow.x * 7. + sin(vFlow.y * .9 - t * rush) * .8);
          float streak = sin(vFlow.y * 2.3 - t * rush + a * 1.6);
          float edge = smoothstep(.78, .97, abs(vFlow.x));
          tint = mix(uDeep, uLight, .5 + .5 * a);
          tint = mix(tint, uFoam, clamp(step(.55 - vFlow.z * .5, streak) * (.45 + vFlow.z * .5) + edge * .7, 0., 1.));
        } else {
          float a = sin(p.x * .9 + sin(p.y * 1.7 + t * .5) * 1.1 + t * .35);
          float b = sin(p.y * 3.1 + sin(p.x * .8 - t * .4) * 1.4 - t * .7);
          tint = mix(uDeep, uLight, .5 + .25 * a + .2 * b);
          tint = mix(tint, uFar, smoothstep(4., -9., p.y) * .75);
          float path = exp(-pow((p.x - uGoldAt - (p.y + 6.) * .12) / 2.6, 2.));
          float glint = smoothstep(.9 - path * .75, .99 - path * .4, a * b);
          tint = mix(tint, mix(uFoam, uGold, path), glint * (.65 + path * .35));
          shine = path * (.25 + glint * .7);
        }
        diffuseColor.rgb = tint;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uGold * shine * .6;');
  };
  const mesh = new THREE.Mesh(kit.own(shape), material);
  mesh.raycast = () => {};
  mesh.receiveShadow = true;
  return mesh;
}

/** A ribbon of running water along points, each with its own half width. */
export function stream(points: { at: V3; half: number }[]): THREE.BufferGeometry {
  const at: number[] = [];
  const flow: number[] = [];
  const index: number[] = [];
  let far = 0.1;
  points.forEach(({ at: spot, half }, i) => {
    const [before, after] = [points[Math.max(0, i - 1)].at, points[Math.min(points.length - 1, i + 1)].at];
    const [dx, dy, dz] = [after[0] - before[0], after[1] - before[1], after[2] - before[2]];
    const flat = Math.hypot(dx, dz) || 1;
    if (i) far += Math.hypot(...spot.map((v, k) => v - points[i - 1].at[k]));
    const fall = Math.min(1, Math.max(0, (-dy / flat - 0.25) * 1.2));
    for (const side of [-1, 1]) {
      at.push(spot[0] + (dz / flat) * half * side, spot[1], spot[2] - (dx / flat) * half * side);
      flow.push(side, far, fall);
    }
    if (i) index.push(2 * i - 2, 2 * i, 2 * i - 1, 2 * i - 1, 2 * i, 2 * i + 1);
  });
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  shape.setAttribute('flow', new THREE.Float32BufferAttribute(flow, 3));
  shape.setIndex(index);
  shape.computeVertexNormals();
  return shape;
}
