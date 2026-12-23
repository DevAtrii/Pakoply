import type { MakeScenery } from '../contract';
import { dam } from './islamabad-dam';
import { margalla } from './islamabad-margalla';
import { sector } from './islamabad-sector';

/** Keyed by board id. */
export const islamabad: Record<string, MakeScenery> = {
  'islamabad-margalla': margalla,
  'islamabad-sector': sector,
  'islamabad-dam': dam,
};
