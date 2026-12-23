import * as THREE from 'three';
import { Engine } from '../../audio/engine';
import { PLAYER_COLORS } from '../../content/colors';
import type { VehicleId } from '../../content/vehicles';
import { disposeVehicle, makeVehicle, type Vehicle3D } from '../vehicles';
import { clamp, mix } from './moves';
import { TILE_TOP, type Slot, type Track } from './shape';
import { Solid, bake } from './solid';
import { TILE_COUNT, type P3 } from '../../content/road';

export interface Pose {
  x: number;
  y: number;
  z: number;
  heading: number;
  /** Nose up or down on a slope. */
  slope: number;
}

const plates = new Map<string, THREE.BufferGeometry>();
/** Painted base in the player's colour, so a vehicle is easy to find from the sofa. */
function plate(color: string): THREE.BufferGeometry {
  let made = plates.get(color);
  if (made) return made;
  const solid = new Solid();
  const loop = (grow: number, y: number): P3[] =>
    Array.from({ length: 20 }, (_, i) => {
      const turn = (i / 20) * Math.PI * 2;
      const [c, s] = [Math.cos(turn), Math.sin(turn)];
      return [Math.sign(c) * Math.abs(c) ** 0.6 * (1.16 + grow), y, Math.sign(s) * Math.abs(s) ** 0.6 * (0.6 + grow)];
    });
  const [outLow, outHigh, inHigh, inLow] = [loop(0.12, 0), loop(0.09, 0.13), loop(-0.03, 0.13), loop(-0.05, 0.07)];
  const cream = new THREE.Color('#fff3da');
  for (let i = 0; i < 20; i += 1) {
    const j = (i + 1) % 20;
    solid.quad(outLow[j], outLow[i], outHigh[i], outHigh[j], color, 0.72);
    solid.quad(outHigh[j], outHigh[i], inHigh[i], inHigh[j], cream);
    solid.quad(inHigh[j], inHigh[i], inLow[i], inLow[j], color, 0.8);
    solid.tri(inLow[j], inLow[i], [0, 0.07, 0], color);
  }
  made = solid.build();
  plates.set(color, made);
  return made;
}
const painted = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.6 });

/** Light thrown on the road by headlights. */
const beamShape = (() => {
  const made = new THREE.BufferGeometry();
  made.setAttribute('position', new THREE.Float32BufferAttribute([0.7, 0, -0.2, 0.7, 0, 0.2, 4.4, 0, 1.5, 4.4, 0, -1.5], 3));
  made.setAttribute('uv', new THREE.Float32BufferAttribute([0.5, 0.35, 0.5, 0.65, 1, 0.9, 1, 0.1], 2));
  made.setIndex([0, 1, 2, 0, 2, 3]);
  return made;
})();

/** One player's vehicle on the board. Parked it is a single mesh; driving it is the full moving model. */
export class Car {
  readonly id: string;
  readonly vehicle: VehicleId;
  readonly color: string;
  readonly root = new THREE.Group();
  /** Everything that leans, shakes and shrinks. */
  readonly body = new THREE.Group();
  readonly beam: THREE.Mesh;
  tile = 0;
  slot: Slot = { at: [0, 0], size: 1 };
  /** How fast it is going, 0 to 1. Drives the model and the engine sound. */
  go = 0;
  out = false;
  busy = false;
  shrink = 1;
  private still: THREE.Mesh;
  private live: Vehicle3D | null = null;
  private engine: Engine | null;

  constructor(player: { id: string; vehicle: VehicleId; color: number }, silent: boolean, glow: THREE.MeshBasicMaterial) {
    this.id = player.id;
    this.vehicle = player.vehicle;
    this.color = PLAYER_COLORS[player.color % PLAYER_COLORS.length];
    const model = makeVehicle(player.vehicle);
    this.still = new THREE.Mesh(bake(model.root), painted);
    disposeVehicle(model);
    this.still.castShadow = true;
    this.still.position.y = 0.09;
    const base = new THREE.Mesh(plate(this.color), painted);
    base.castShadow = base.receiveShadow = true;
    this.beam = new THREE.Mesh(beamShape, glow);
    this.beam.position.y = 0.16;
    this.beam.visible = false;
    this.body.add(this.still);
    this.root.add(base, this.body, this.beam);
    this.root.name = `car:${player.id}`;
    this.engine = silent ? null : new Engine(player.vehicle);
  }

  /** Swaps in the moving model. Kept only for the vehicle that needs it. */
  wake(on: boolean): void {
    if (on === !!this.live) return;
    if (on) {
      this.live = makeVehicle(this.vehicle);
      this.live.root.position.y = 0.09;
      this.body.add(this.live.root);
    } else if (this.live) {
      disposeVehicle(this.live);
      this.live = null;
    }
    this.still.visible = !on;
  }

  pose({ x, y, z, heading, slope }: Pose, size: number): void {
    this.root.position.set(x, y + TILE_TOP, z);
    this.root.rotation.set(0, heading, slope, 'YZX');
    this.root.scale.setScalar(Math.max(0.001, size * this.shrink));
  }

  update(t: number, dt: number): void {
    this.live?.update(t, this.go < 0.01 ? 0 : this.go, dt);
    this.engine?.update(t, this.go);
  }

  stop(): void {
    this.go = 0;
    this.engine?.stop();
  }

  dispose(): void {
    this.stop();
    this.wake(false);
    this.still.geometry.dispose();
    this.root.removeFromParent();
  }
}

export function posed(track: Track, tile: number, slot: Slot): Pose {
  const spot = track.road.tiles[tile];
  const [x, y, z] = track.world(tile, slot.at);
  return { x, y, z, heading: spot.heading, slope: slopeAt(track, tile / TILE_COUNT) };
}
export function driven(track: Track, lap: number): Pose {
  const spot = track.road.at(lap);
  return { ...spot, slope: slopeAt(track, lap) };
}
const slopeAt = (track: Track, lap: number): number => {
  const d = 0.6 / track.road.length;
  return clamp(Math.atan2(track.road.at(lap + d).y - track.road.at(lap - d).y, 1.2), -0.5, 0.5);
};
export function between(a: Pose, b: Pose, k: number): Pose {
  const turn = Math.atan2(Math.sin(b.heading - a.heading), Math.cos(b.heading - a.heading));
  return { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), z: mix(a.z, b.z, k), heading: a.heading + turn * k, slope: mix(a.slope, b.slope, k) };
}
