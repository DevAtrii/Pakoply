import type { MakeScenery } from '../contract';
import { faisalabad } from './faisalabad';
import { islamabad } from './islamabad';
import { karachi } from './karachi';
import { lahore } from './lahore';
import { multan } from './multan';

export const SCENERY: Record<string, MakeScenery> = { ...lahore, ...karachi, ...faisalabad, ...multan, ...islamabad };
