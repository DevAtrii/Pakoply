import type { CityId } from './types';

export const DICE = [
  { id: 'lahore-patang', city: 'lahore', name: 'Kite paper' },
  { id: 'lahore-eent', city: 'lahore', name: 'Red brick' },
  { id: 'lahore-paan', city: 'lahore', name: 'Paan leaf' },
  { id: 'karachi-sheesha', city: 'karachi', name: 'Sea glass' },
  { id: 'karachi-chrome', city: 'karachi', name: 'Bus chrome' },
  { id: 'karachi-degh', city: 'karachi', name: 'Biryani degh' },
  { id: 'faisalabad-kapra', city: 'faisalabad', name: 'Woven cloth' },
  { id: 'faisalabad-ghanta', city: 'faisalabad', name: 'Clock face' },
  { id: 'faisalabad-dhaga', city: 'faisalabad', name: 'Thread spool' },
  { id: 'multan-neeli', city: 'multan', name: 'Blue pottery' },
  { id: 'multan-aam', city: 'multan', name: 'Mango' },
  { id: 'multan-mitti', city: 'multan', name: 'Clay' },
  { id: 'islamabad-marble', city: 'islamabad', name: 'Marble' },
  { id: 'islamabad-pine', city: 'islamabad', name: 'Pine wood' },
  { id: 'islamabad-file', city: 'islamabad', name: 'Rubber-stamp file' },
] as const satisfies readonly { id: string; city: CityId; name: string }[];
export type DiceSkinId = (typeof DICE)[number]['id'];
