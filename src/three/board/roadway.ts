import * as THREE from 'three';
import { TILE_COUNT, type P3 } from '../../content/road';
import type { Look } from '../contract';
import { DECK, KERB_TOP, KERB_WIDTH, type Track } from './shape';
import { Solid } from './solid';

const up = ([x, y, z]: P3, by: number): P3 => [x, y + by, z];
const at = ([x, , z]: P3, y: number): P3 => [x, y, z];

const INK = '#17120f';
const CREAM = '#fff6e2';
/** The dark edge around the road, like the outline of a sticker, and how far its soft shadow reaches. */
const EDGE_WIDTH = 0.24;
const SHADOW = 1.15;

/** Asphalt, pale kerbs in a dark edge, direction arrows, and decorated side walls wherever the road climbs. */
export function makeRoadway(track: Track, look: Look['road'], low: boolean): THREE.Mesh {
  const { road } = track;
  const solid = new Solid();
  const cuts = low ? 180 : 330;
  const edge = road.half + KERB_WIDTH;
  // Dark under every tile, whatever colours the scenery asks for.
  const surface = `#${new THREE.Color(look.surface).lerp(new THREE.Color(INK), 0.5).getHexString()}`;
  const rows = Array.from({ length: cuts }, (_, i) => {
    const lap = i / cuts;
    const spot = road.at(lap);
    const [left, right, leftOut, rightOut, leftFar, rightFar] = [-road.half, road.half, -edge, edge, -edge - EDGE_WIDTH, edge + EDGE_WIDTH].map((off) => track.beside(lap, off));
    // Low ramps stand on the ground. Higher up it is a deck, and the scenery brings pillars or hills.
    return { left, right, leftOut, rightOut, leftFar, rightFar, foot: spot.y < 0.6 ? Math.min(spot.y, 0) - 0.12 : spot.y - 0.62, y: spot.y };
  });
  const block = Math.max(2, Math.round((0.62 * cuts) / road.length));
  rows.forEach((a, i) => {
    const b = rows[(i + 1) % cuts];
    solid.quad(up(a.left, DECK), up(a.right, DECK), up(b.right, DECK), up(b.left, DECK), surface);
    for (const [near, kerb, far, nearB, kerbB, farB, flip] of [[a.right, a.rightOut, a.rightFar, b.right, b.rightOut, b.rightFar, false], [a.left, a.leftOut, a.leftFar, b.left, b.leftOut, b.leftFar, true]] as const) {
      const face = (p: P3, q: P3, r: P3, s: P3, color: string, shade = 1) => (flip ? solid.quad(p, s, r, q, color, shade) : solid.quad(p, q, r, s, color, shade));
      face(up(near, DECK), up(near, KERB_TOP), up(nearB, KERB_TOP), up(nearB, DECK), CREAM, 0.7);
      face(up(near, KERB_TOP), up(kerb, KERB_TOP), up(kerbB, KERB_TOP), up(nearB, KERB_TOP), CREAM);
      face(up(kerb, KERB_TOP), up(far, KERB_TOP - 0.05), up(farB, KERB_TOP - 0.05), up(kerbB, KERB_TOP), INK);
      const [foot, footB] = [a.foot, b.foot];
      const [lip, lipB] = [Math.max(foot, a.y - 0.16), Math.max(footB, b.y - 0.16)];
      face(up(far, KERB_TOP - 0.05), at(far, lip), at(farB, lipB), up(farB, KERB_TOP - 0.05), INK);
      if (lip - foot < 0.05 && lipB - footB < 0.05) continue;
      // Walls: a painted band on top, then panels with a lighter pillar between them.
      const [band, bandB] = [Math.max(foot, lip - 0.26), Math.max(footB, lipB - 0.26)];
      face(at(far, lip), at(far, band), at(farB, bandB), at(farB, lipB), look.edge, 0.85);
      const pillar = i % (block * 6) < Math.max(1, block / 2);
      face(at(far, band), at(far, foot), at(farB, footB), at(farB, bandB), look.surface, pillar ? 0.7 : 1.15);
    }
    if (a.y > 0.6) solid.quad(at(a.leftFar, a.foot), at(b.leftFar, b.foot), at(b.rightFar, b.foot), at(a.rightFar, a.foot), look.surface, 0.6);
  });
  arrows(track, look, solid);
  const mesh = new THREE.Mesh(solid.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, flatShading: true, side: THREE.DoubleSide }));
  mesh.receiveShadow = true;
  mesh.castShadow = road.tiles.some((tile) => tile.y > 0.5);
  mesh.add(makeShadow(track, low));
  return mesh;
}

/** A soft dark band on the ground on both sides, so the road looks raised even without real shadows. */
function makeShadow(track: Track, low: boolean): THREE.Mesh {
  const cuts = low ? 120 : 220;
  const start = track.road.half + KERB_WIDTH + EDGE_WIDTH - 0.05;
  const steps = [[start, 0.62], [start + SHADOW * 0.35, 0.3], [start + SHADOW, 0]] as const;
  const [spots, colors, faces]: number[][] = [[], [], []];
  const paint = new THREE.Color(INK);
  for (const side of [1, -1]) {
    const first = spots.length / 3;
    for (let i = 0; i <= cuts; i += 1) {
      const lap = (i % cuts) / cuts;
      for (const [off, dark] of steps) {
        const [x, y, z] = track.beside(lap, off * side);
        spots.push(x, y + 0.02, z);
        // Where the road leaves the ground there is nothing for this to lie on.
        colors.push(paint.r, paint.g, paint.b, dark * Math.max(0, 1 - Math.max(0, y) / 0.35));
      }
    }
    for (let i = 0; i < cuts; i += 1) {
      for (let k = 0; k < steps.length - 1; k += 1) {
        const [a, b] = [first + i * steps.length + k, first + (i + 1) * steps.length + k];
        faces.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
  shape.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
  shape.setIndex(faces);
  const mesh = new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
  mesh.renderOrder = -1;
  return mesh;
}

/** Shows which way to drive, in the gap between two tiles. */
function arrows(track: Track, look: Look['road'], solid: Solid): void {
  const gap = track.step - track.half * 2;
  const long = Math.min(0.42, gap * 0.8);
  const count = Math.max(1, Math.floor(gap / 0.55));
  for (let i = 0; i < TILE_COUNT; i += 1) {
    for (let n = 0; n < count; n += 1) {
      const lap = (i + 0.5) / TILE_COUNT + ((n - (count - 1) / 2) * 0.5) / track.road.length;
      const point = (along: number, across: number): P3 => up(track.beside(lap + along / track.road.length, across), DECK + 0.012);
      for (const side of [1, -1]) {
        const [tip, wing] = [[point(long / 2, 0), point(long / 2 - 0.13, 0)], [point(-long / 2 + 0.13, 0.62 * track.road.size * side), point(-long / 2, 0.62 * track.road.size * side)]];
        if (side > 0) solid.quad(tip[0], tip[1], wing[1], wing[0], look.line);
        else solid.quad(tip[0], wing[0], wing[1], tip[1], look.line);
      }
    }
  }
}
