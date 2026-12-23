import type { CityId } from './types';

/** Hidden surprises. Nobody is told about them. Tapping works on the TV with a mouse and on the board shown on phones. */
export type Trigger =
  /** Tap this named part of the scenery this many times within a few seconds. */
  | { on: 'tap'; what: Touchable; times: number }
  /** Something in the game itself. The names are explained in `note`. */
  | { on: 'game'; rule: 'threeInCity' | 'doubleOne' | 'sameTile' | 'richestEnters' }
  /** Nobody has touched anything for this many seconds. */
  | { on: 'quiet'; seconds: number };

/** Names each city's scenery must expose in `Scenery.touch` on ALL of its boards. */
export const TOUCHABLES = {
  lahore: ['nihari', 'kite'],
  karachi: ['sea', 'bus'],
  faisalabad: ['ghanta', 'loom'],
  multan: ['sun', 'mango'],
  islamabad: ['monkey', 'file'],
} as const satisfies Record<CityId, readonly string[]>;
export type Touchable = (typeof TOUCHABLES)[CityId][number];

export interface Egg {
  id: string;
  city: CityId;
  trigger: Trigger;
  /** What everyone sees. */
  note: string;
  /** Rupees from the bank, if any, and who gets them. */
  gift?: { amount: number; to: 'all' | 'finder' };
  /** Voice line id from the plan. */
  line: string;
  /** Said right after it. */
  then?: string;
}
export const EGGS: Egg[] = [
  { id: 'nihari', city: 'lahore', trigger: { on: 'tap', what: 'nihari', times: 5 }, note: 'The cook runs around the board waving a ladle at everyone', line: 'E1' },
  { id: 'smog', city: 'lahore', trigger: { on: 'game', rule: 'threeInCity' }, note: 'Three landings in Lahore in a row: smog rolls in, and players wipe it away by swiping on their phones', line: 'E2' },
  { id: 'patang', city: 'lahore', trigger: { on: 'tap', what: 'kite', times: 3 }, note: 'Two kites fight in the sky, one string is cut, and the loser drifts down on the leader', line: 'L1' },
  { id: 'kashti', city: 'karachi', trigger: { on: 'game', rule: 'doubleOne' }, note: 'Double 1 in Karachi: the streets flood and vehicles float for one round', line: 'E3' },
  { id: 'lehar', city: 'karachi', trigger: { on: 'tap', what: 'sea', times: 4 }, note: 'A big wave splashes the glass of the TV and drips down', line: 'E4' },
  { id: 'busparty', city: 'karachi', trigger: { on: 'tap', what: 'bus', times: 4 }, note: 'The painted bus lights up, honks a tune and bounces like a party', line: 'K3' },
  { id: 'jugat', city: 'faisalabad', trigger: { on: 'game', rule: 'sameTile' }, note: 'Two players on one Faisalabad tile: a jugat battle, and the crowd votes on phones', line: 'E5' },
  { id: 'ghanta', city: 'faisalabad', trigger: { on: 'tap', what: 'ghanta', times: 8 }, note: 'Eight taps, one for each bazaar: the clock spins wildly and everyone gets Rs 88', gift: { amount: 88, to: 'all' }, line: 'V44', then: 'E6' },
  { id: 'dhaga', city: 'faisalabad', trigger: { on: 'tap', what: 'loom', times: 5 }, note: 'The loom goes mad and wraps the leader in cloth', line: 'F1' },
  { id: 'garmi', city: 'multan', trigger: { on: 'tap', what: 'sun', times: 3 }, note: 'The sun puts on sunglasses and the whole board sags and drips', line: 'E7' },
  { id: 'aam', city: 'multan', trigger: { on: 'tap', what: 'mango', times: 4 }, note: 'Mangoes rain down, and the finder gets Rs 100', gift: { amount: 100, to: 'finder' }, line: 'E8' },
  { id: 'halwa', city: 'multan', trigger: { on: 'game', rule: 'sameTile' }, note: 'Two players on one Multan tile share a giant box of sohan halwa', line: 'M3' },
  { id: 'soor', city: 'islamabad', trigger: { on: 'quiet', seconds: 25 }, note: 'A family of wild boars trots across the board', line: 'E9' },
  { id: 'protocol', city: 'islamabad', trigger: { on: 'game', rule: 'richestEnters' }, note: 'The richest player enters Islamabad: a motorcade with sirens holds everyone up', line: 'E10' },
  { id: 'bandar', city: 'islamabad', trigger: { on: 'tap', what: 'monkey', times: 3 }, note: 'A Margalla monkey steals the dice, looks at them, and throws them back', line: 'I2' },
  { id: 'file', city: 'islamabad', trigger: { on: 'tap', what: 'file', times: 4 }, note: 'The file grows wings and flies from desk to desk collecting stamps, and lands back where it began', line: 'I3' },
];
