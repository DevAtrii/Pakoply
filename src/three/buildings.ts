import type { CityId } from '../content/types';
import { faisalabad } from './building-faisalabad';
import { islamabad } from './building-islamabad';
import { karachi } from './building-karachi';
import { construct, type Builder, type V3 } from './building-kit';
import { lahore } from './building-lahore';
import { multan } from './building-multan';
import type { MakeBuilding } from './contract';

const builders: Record<CityId, readonly [Builder, Builder, Builder]> = { lahore, karachi, faisalabad, multan, islamabad };

/** Level 1 is smaller all round and level 2 a little taller, so every upgrade is a clear step up from far away. */
const SIZE = { 1: [0.82, 0.82, 0.82], 2: [1, 1.12, 1], 3: [1, 1, 1] } satisfies Record<number, V3>;

/** Each model is one still mesh plus one or two moving ones, and all buildings share a single material. */
export const makeBuilding: MakeBuilding = (city, level) => construct(builders[city][level - 1], SIZE[level]);
