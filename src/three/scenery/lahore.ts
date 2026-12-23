import type { MakeScenery } from '../contract';
import { foodstreet } from './lahore-food';
import { gali } from './lahore-gali';
import { nehar } from './lahore-nehar';

/** Keyed by board id. */
export const lahore: Record<string, MakeScenery> = {
  'lahore-gali': gali,
  'lahore-nehar': nehar,
  'lahore-foodstreet': foodstreet,
};
