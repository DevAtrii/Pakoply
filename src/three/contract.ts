import type * as THREE from 'three';
import type { DiceSkinId } from '../content/dice';
import type { Road } from '../content/road';
import type { CityId, SpecialId } from '../content/types';

/** How the separately built 3D parts fit together. World units: a tile is about 2.9 long and the road 2.5 wide. Y is up. */

export interface Look {
  sky: string;
  /** Distance haze. Leave near and far wide enough that the far side of the board stays readable. */
  fog: { color: string; near: number; far: number };
  sun: { color: string; power: number; at: [number, number, number] };
  ambient: { sky: string; ground: string; power: number };
  road: { surface: string; edge: string; line: string };
}

export interface Scenery {
  root: THREE.Group;
  look: Look;
  update(t: number, dt: number): void;
  /** Things a player can tap for a surprise. The names come from TOUCHABLES in src/content/eggs.ts. */
  touch: Record<string, THREE.Object3D>;
  dispose(): void;
}
/** `low` asks for fewer, simpler parts for phones and weak TVs. */
export type MakeScenery = (road: Road, options: { low: boolean }) => Scenery;

/** A model standing on y = 0, centred, inside a circle of radius 1.1. Its front faces +Z. */
export interface Model {
  root: THREE.Group;
  update?(t: number, dt: number): void;
  dispose(): void;
}
export type MakeBuilding = (city: CityId, level: 1 | 2 | 3) => Model;
/** An arch across the road. The road runs along X through the middle, and 2.6 wide by 2.4 high stays open. */
export type MakeGate = (city: CityId) => Model;
/** Stands beside a special tile. */
export type MakeSpecial = (special: SpecialId) => Model;

export interface DiceThrow {
  root: THREE.Group;
  /** Rolls to exactly these values and resolves when the dice have settled. */
  throw(values: number[], skin: DiceSkinId): Promise<void>;
  /** Puts them there without a throw, for a screen that was hidden meanwhile. */
  lay(values: number[], skin: DiceSkinId): void;
  update(t: number, dt: number): void;
  hide(): void;
  dispose(): void;
}
