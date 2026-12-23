import type { MakeScenery } from '../contract';
import { ghanta } from './faisalabad-ghanta';
import { kapra } from './faisalabad-kapra';
import { mill } from './faisalabad-mill';

/** Keyed by board id. */
export const faisalabad: Record<string, MakeScenery> = {
  'faisalabad-ghanta': ghanta,
  'faisalabad-mill': mill,
  'faisalabad-kapra': kapra,
};
