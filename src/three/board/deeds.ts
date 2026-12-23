import * as THREE from 'three';
import { CITIES, CITY_IDS } from '../../content/cities';
import { isPlaceTile } from '../../content/road';
import type { Tile } from '../../content/types';
import type { Model } from '../contract';
import { drop, outBack, type Moves } from './moves';
import { makeBuilding } from './parts';
import { CITY_ART } from './pictures';
import type { Track } from './shape';

interface Plot {
  index: number;
  city: Extract<Tile, { kind: 'place' }>['city'];
  spot: THREE.Vector3;
  size: number;
  owner: string | null;
  level: number;
  flag: THREE.Mesh | null;
  model: Model | null;
}
export interface Owner {
  color: string;
  cloth: THREE.Material;
}

const POLE = 2.15;
const PALE = new THREE.Color('#fff3da');
/** Pole and cloth in one mesh. The cloth shows the owner's picture; the pole uses one plain corner of it. */
function flagShape(): THREE.BufferGeometry {
  const spots: number[] = [];
  const sheet: number[] = [];
  const add = (x: number, y: number, z: number, u: number, v: number) => (spots.push(x, y, z), sheet.push(u, v));
  const pole = (sides: number, r: number, low: number, high: number, u: number, v: number) => {
    for (let i = 0; i < sides; i += 1) {
      const [a, b] = [(i / sides) * Math.PI * 2, ((i + 1) / sides) * Math.PI * 2];
      const [ax, az, bx, bz] = [Math.cos(a) * r, Math.sin(a) * r, Math.cos(b) * r, Math.sin(b) * r];
      for (const [x, y, z] of [[ax, low, az], [ax, high, az], [bx, high, bz], [ax, low, az], [bx, high, bz], [bx, low, bz], [ax, high, az], [0, high + r * 0.6, 0], [bx, high, bz]]) add(x, y, z, u, v);
    }
  };
  pole(6, 0.055, 0, POLE, 0.01, 0.99);
  pole(6, 0.12, POLE - 0.02, POLE + 0.16, 0.99, 0.99);
  const cuts = 7;
  for (let i = 0; i < cuts; i += 1) {
    const [a, b] = [i / cuts, (i + 1) / cuts];
    const at = (k: number) => 0.05 + k * 1.6;
    for (const [k, v] of [[a, 0], [b, 0], [b, 1], [a, 0], [b, 1], [a, 1]]) add(at(k), POLE - 1.14 + v * 1.1, 0, 0.03 + k * 0.94, 0.03 + v * 0.92);
  }
  const made = new THREE.BufferGeometry();
  made.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
  made.setAttribute('uv', new THREE.Float32BufferAttribute(sheet, 2));
  made.computeVertexNormals();
  return made;
}

/** A painted flower with the city's figure in the middle, one square per city. */
function rosettes(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [192 * CITY_IDS.length, 192];
  const c = canvas.getContext('2d')!;
  CITY_IDS.forEach((city, i) => {
    const { color } = CITIES[city];
    c.save();
    c.translate(192 * i + 96, 96);
    c.scale(92, 92);
    c.fillStyle = color;
    for (let n = 0; n < 12; n += 1) {
      c.rotate(Math.PI / 6);
      c.beginPath();
      c.ellipse(0, -0.72, 0.15, 0.24, 0, 0, 7);
      c.fill();
    }
    c.beginPath();
    c.arc(0, 0, 0.44, 0, 7);
    c.fill();
    c.fillStyle = '#fff3da';
    c.scale(0.26, 0.26);
    CITY_ART[city](c);
    c.restore();
  });
  const sheet = new THREE.CanvasTexture(canvas);
  sheet.colorSpace = THREE.SRGBColorSpace;
  sheet.anisotropy = 4;
  return sheet;
}

/** Plots, flags and buildings beside the place tiles. */
export class Deeds {
  readonly root = new THREE.Group();
  readonly plots = new Map<number, Plot>();
  private pads: THREE.InstancedMesh;
  private tops: THREE.InstancedMesh;
  private flowers: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private flags = flagShape();
  private order: number[] = [];
  private yaw = 0;
  private paint = new THREE.Color();

  constructor(track: Track, tiles: Tile[]) {
    const places = tiles.flatMap((tile, index) => (tile.kind === 'place' && isPlaceTile(index) ? [{ tile, index }] : []));
    const box = new THREE.CylinderGeometry(1.12, 1.2, 0.2, 8).rotateY(Math.PI / 8).translate(0, 0.06, 0);
    const top = new THREE.CylinderGeometry(0.93, 0.93, 0.06, 8).rotateY(Math.PI / 8).translate(0, 0.17, 0);
    this.pads = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.6 }), places.length);
    this.tops = new THREE.InstancedMesh(top, new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.9 }), places.length);
    this.pads.receiveShadow = this.tops.receiveShadow = true;
    const pose = new THREE.Object3D();
    places.forEach(({ tile, index }, i) => {
      const plot = track.road.plots[index];
      const size = track.padSize(index);
      pose.position.set(plot.x, plot.y, plot.z);
      pose.rotation.y = plot.heading;
      pose.scale.set(size, 1, size);
      pose.updateMatrix();
      this.pads.setMatrixAt(i, pose.matrix);
      this.tops.setMatrixAt(i, pose.matrix);
      this.order.push(index);
      this.plots.set(index, { index, city: tile.city, spot: new THREE.Vector3(plot.x, plot.y + 0.2, plot.z), size, owner: null, level: 0, flag: null, model: null });
    });
    const petals = new THREE.BufferGeometry();
    petals.setAttribute('position', new THREE.Float32BufferAttribute(places.flatMap(({ index }) => {
      const { spot, size } = this.plots.get(index)!;
      return [[-1, 1], [1, 1], [1, -1], [-1, 1], [1, -1], [-1, -1]].flatMap(([x, z]) => [spot.x + x * 0.8 * size, spot.y + 0.012, spot.z + z * 0.8 * size]);
    }), 3));
    petals.setAttribute('uv', new THREE.Float32BufferAttribute(places.flatMap(({ tile }) => {
      const left = CITY_IDS.indexOf(tile.city);
      return [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]].flatMap(([u, v]) => [(left + u) / CITY_IDS.length, v]);
    }), 2));
    petals.computeVertexNormals();
    this.flowers = new THREE.Mesh(petals, new THREE.MeshStandardMaterial({ map: rosettes(), transparent: true, opacity: 0.45, depthWrite: false, roughness: 0.9 }));
    this.flowers.receiveShadow = true;
    this.root.add(this.flowers);
    this.root.add(this.pads, this.tops);
    places.forEach(({ index }) => this.color(index, null));
  }

  private color(index: number, color: string | null): void {
    const i = this.order.indexOf(index);
    if (i < 0) return;
    const city = CITIES[this.plots.get(index)!.city].color;
    // An empty plot is pale and quiet. It lights up in the owner's colour once somebody buys it.
    this.pads.setColorAt(i, this.paint.set(color ?? city).lerp(PALE, color ? 0 : 0.55));
    this.tops.setColorAt(i, this.paint.set(color ?? city).lerp(PALE, color ? 0.35 : 0.85));
    this.pads.instanceColor!.needsUpdate = this.tops.instanceColor!.needsUpdate = true;
  }

  /** Where coins land and things burst: a little above the plot. */
  top(index: number): THREE.Vector3 {
    const plot = this.plots.get(index);
    return plot ? plot.spot.clone().setY(plot.spot.y + 0.5 + plot.level * 0.55) : new THREE.Vector3();
  }

  /** Turns flags and buildings to the camera. */
  face(yaw: number): void {
    this.yaw = yaw;
    for (const plot of this.plots.values()) this.arrange(plot);
  }

  private arrange(plot: Plot): void {
    const [s, c] = [Math.sin(this.yaw), Math.cos(this.yaw)];
    // With a building the flag moves to the front left corner and shrinks, so both stay in view.
    const [side, front] = plot.level ? [-0.95 * plot.size, 0.72 * plot.size] : [-0.72 * plot.size, 0.1];
    plot.flag?.position.set(plot.spot.x + side * c + front * s, plot.spot.y, plot.spot.z - side * s + front * c);
    plot.flag?.rotation.set(0, this.yaw, 0);
    plot.flag?.scale.setScalar(plot.level ? 0.62 : 1);
    plot.model?.root.position.copy(plot.spot);
    plot.model?.root.rotation.set(0, this.yaw, 0);
    plot.model?.root.scale.setScalar(plot.size * 0.95);
  }

  /** Puts a place in exactly this state, with no animation. */
  set(index: number, owner: string | null, level: number, look: Owner | null): void {
    const plot = this.plots.get(index);
    if (!plot || (plot.owner === owner && plot.level === level)) return;
    if (plot.owner !== owner) {
      plot.flag?.removeFromParent();
      plot.flag = null;
      if (owner && look) {
        plot.flag = new THREE.Mesh(this.flags, look.cloth);
        plot.flag.castShadow = true;
        this.root.add(plot.flag);
      }
      this.color(index, look?.color ?? null);
    }
    if (plot.level !== level || !owner) {
      plot.model?.root.removeFromParent();
      plot.model?.dispose();
      plot.model = null;
      if (owner && level > 0) {
        plot.model = makeBuilding(plot.city, level as 1 | 2 | 3);
        plot.model.root.traverse((item) => {
          if (item instanceof THREE.Mesh) item.castShadow = true;
        });
        this.root.add(plot.model.root);
      }
    }
    plot.owner = owner;
    plot.level = level;
    this.arrange(plot);
  }

  /** Lets go of an owner's cloth before it is freed. */
  clear(): void {
    for (const { index } of this.plots.values()) this.set(index, null, 0, null);
  }

  /** The flag or building falls from the sky and lands hard. */
  land(index: number, moves: Moves, hit: () => void): Promise<void> {
    const plot = this.plots.get(index);
    const thing = plot?.level ? plot.model?.root : plot?.flag;
    if (!plot || !thing) return Promise.resolve();
    const [y, size] = [thing.position.y, thing.scale.x];
    let landed = false;
    return moves.run(0.7, (k) => {
      thing.position.y = y + drop(k) * 7;
      if (k >= 0.55 && !landed) {
        landed = true;
        hit();
      }
      const squash = k < 0.55 ? 1 + 0.12 * k : 1 - 0.3 * Math.sin(((k - 0.55) / 0.45) * Math.PI) * (1 - k);
      thing.scale.set(size * (2 - squash), size * squash, size * (2 - squash));
      if (k === 1) thing.scale.setScalar(size);
    });
  }

  /** A quick happy jump of whatever stands there. */
  bounce(index: number, moves: Moves, strong = 0.3): Promise<void> {
    const plot = this.plots.get(index);
    const thing = plot?.level ? plot.model?.root : plot?.flag;
    if (!thing) return Promise.resolve();
    const size = thing.scale.x;
    return moves.run(0.42, (k) => {
      const up = Math.sin(k * Math.PI * 2) * (1 - k) * strong;
      thing.scale.set(size * (1 - up * 0.5), size * (1 + up), size * (1 - up * 0.5));
      if (k === 1) thing.scale.setScalar(size);
    });
  }

  /** Shrinks away. The caller sets the new state afterwards. */
  leave(index: number, moves: Moves): Promise<void> {
    const plot = this.plots.get(index);
    const thing = plot?.level ? plot.model?.root : plot?.flag;
    if (!thing) return Promise.resolve();
    const size = thing.scale.x;
    return moves.run(0.34, (k) => {
      thing.scale.setScalar(Math.max(0.001, size * (1 - outBack(k) * k)));
      thing.rotation.y = this.yaw + k * 5;
    });
  }

  update(t: number, dt: number): void {
    for (const { model } of this.plots.values()) model?.update?.(t, dt);
  }

  dispose(): void {
    this.clear();
    for (const mesh of [this.pads, this.tops]) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      mesh.dispose();
    }
    this.flags.dispose();
    this.flowers.geometry.dispose();
    this.flowers.material.map?.dispose();
    this.flowers.material.dispose();
    this.root.removeFromParent();
  }
}
/** Cloth for one player's flags: their colour with their vehicle on it. */
export function clothOf(color: string, picture: CanvasImageSource | null, time: { value: number }): THREE.MeshStandardMaterial {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [320, 224];
  const c = canvas.getContext('2d')!;
  c.fillStyle = color;
  c.fillRect(0, 0, 320, 224);
  c.fillStyle = '#fff3da';
  for (let x = 0; x < 320; x += 32) {
    for (const [y, tip] of [[0, 17], [224, 207]]) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 16, tip);
      c.lineTo(x + 32, y);
      c.fill();
    }
  }
  c.save();
  c.beginPath();
  c.ellipse(166, 112, 116, 86, 0, 0, 7);
  c.fill();
  c.clip();
  if (picture) c.drawImage(picture, 166 - 122, 112 - 128, 244, 244);
  c.restore();
  // Two plain corners colour the pole and the knob on it.
  c.fillStyle = '#7a4320';
  c.fillRect(0, 0, 9, 7);
  c.fillStyle = '#f7a81b';
  c.fillRect(311, 0, 9, 7);
  const sheet = new THREE.CanvasTexture(canvas);
  sheet.colorSpace = THREE.SRGBColorSpace;
  sheet.anisotropy = 4;
  const cloth = new THREE.MeshStandardMaterial({ map: sheet, emissiveMap: sheet, emissive: '#ffffff', emissiveIntensity: 0.4, side: THREE.DoubleSide, roughness: 0.8 });
  cloth.onBeforeCompile = (shader) => {
    shader.uniforms.time = time;
    shader.vertexShader = `uniform float time;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      if (position.x > 0.14) {
        float loose = position.x - 0.05;
        float place = modelMatrix[3].x + modelMatrix[3].z;
        transformed.z += sin(position.x * 4.2 - time * 4.6 + place) * 0.13 * loose;
        transformed.y += sin(position.x * 3.0 - time * 3.4 + place) * 0.05 * loose;
      }`,
    );
  };
  cloth.customProgramCacheKey = () => 'flag';
  return cloth;
}
