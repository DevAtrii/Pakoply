import type { DiceSkinId } from '../content/dice';
import type { CityId, SpecialId, Tile } from '../content/types';
import type { VehicleId } from '../content/vehicles';

/** Everything the rules know. Plain data, so it can be saved, sent and tested. */

export interface Rules {
  minutes: number | null;
  trades: boolean;
  tradeLimit: number | null;
  startMoney: number;
}

export interface Player {
  id: string;
  name: string;
  vehicle: VehicleId;
  /** Index into PLAYER_COLORS. */
  color: number;
  money: number;
  /** 0 to 29. */
  tile: number;
  out: boolean;
  /** Turns still to miss. */
  wait: number;
  qabzaUsed: boolean;
  trades: number;
  /** Back-to-back rents received. */
  streak: number;
  /** Effects waiting for this player's next throw, rent or visitor. */
  oneDie: boolean;
  halfRoll: boolean;
  chooseDie: boolean;
  freeRent: boolean;
  hostVisitor: boolean;
  /** Own places in this city collect nothing until that round. */
  noRent: { city: CityId; until: number } | null;
}

export interface Deed {
  owner: string;
  level: 0 | 1 | 2 | 3;
}

export interface Basket {
  money: number;
  places: string[];
}
export interface TradeOffer {
  from: string;
  to: string;
  give: Basket;
  get: Basket;
  /** Milliseconds left to answer. */
  left: number;
}

/** What the game is waiting for. Exactly one at a time, and only `who` can answer it. */
export type Ask =
  | { ask: 'roll'; who: string; choose: boolean }
  | { ask: 'buy'; who: string; place: string; price: number; canPay: boolean }
  | { ask: 'paper'; who: string }
  | { ask: 'pick'; who: string; amount: number; from: string[] }
  /** Owes more than they have. Sell something, or go out if nothing is left. */
  | { ask: 'raise'; who: string; owed: number; to: string | null }
  /** End of the turn. Each list holds places that can be used right now. */
  | { ask: 'end'; who: string; upgrades: string[]; qabza: string[] }
  /** Both phones throw. `rolls` fills in as they do. */
  | { ask: 'duel'; who: string; owner: string; place: string; rolls: Record<string, number | null> }
  | { ask: 'over'; who: null };

export interface Rank {
  id: string;
  /** Money plus everything owned. */
  worth: number;
}

export interface GameState {
  rng: number;
  board: string;
  tiles: Tile[];
  /** One dice look per city for this game. The thrower uses the look of the city they stand in. */
  dice: Record<CityId, DiceSkinId>;
  rules: Rules;
  players: Player[];
  /** Keyed by place id. */
  deeds: Record<string, Deed>;
  /** Index into `players`. */
  turn: number;
  round: number;
  /** Upgrades already done this turn. Only one is allowed. */
  upgraded: boolean;
  ask: Ask;
  trade: TradeOffer | null;
  /** The lights are out until this round. */
  darkUntil: number | null;
  /** Playing time left in milliseconds, or null when there is no clock. */
  left: number | null;
  paused: boolean;
  ranking: Rank[] | null;
}
/** What everyone may see. */
export type GameView = Omit<GameState, 'rng'>;

export type Reaction = 'tamatar' | 'phool' | 'taali' | 'chappal';

export type Action =
  | { a: 'roll' }
  | { a: 'choose'; n: number }
  | { a: 'buy' }
  | { a: 'skip' }
  | { a: 'paper'; n: number }
  | { a: 'pick'; who: string }
  | { a: 'upgrade'; place: string }
  | { a: 'qabza'; place: string }
  /** Sells one upgrade, or the place itself when it has none, for half price. */
  | { a: 'sell'; place: string }
  | { a: 'done' }
  | { a: 'offer'; to: string; give: Basket; get: Basket }
  | { a: 'answer'; yes: boolean }
  | { a: 'withdraw' };

/** Under 1,000, under 4,000, and everything above. */
export type Size = 'small' | 'big' | 'tabahi';

/** What just happened, in order. The TV plays these one after another, and phones react to the same ones at the same moment. */
export type GameEvent =
  | { e: 'start'; order: string[] }
  | { e: 'turn'; who: string }
  | { e: 'missed'; who: string }
  | { e: 'dice'; who: string; dice: number[]; total: number; skin: DiceSkinId; note: 'oneDie' | 'halfRoll' | 'choose' | null }
  /** Drive tile by tile. `steps` is negative when going backwards. */
  | { e: 'move'; who: string; from: number; to: number; steps: number }
  /** Moved without driving, for example swapped by a storm. */
  | { e: 'fly'; who: string; to: number }
  /** Drove past or onto a City Gate. */
  | { e: 'gate'; who: string; city: CityId; amount: number }
  | { e: 'card'; who: string; card: string }
  | { e: 'special'; who: string; special: SpecialId }
  | { e: 'paper'; who: string; picked: number; result: 'free' | 'fine' | 'wait'; papers: ('free' | 'fine' | 'wait')[] }
  | { e: 'dark'; on: boolean }
  | { e: 'committee'; pot: number; winner: string }
  /** Between a player and the bank. Positive is money in. */
  | { e: 'bank'; who: string; amount: number; why: 'gate' | 'chai' | 'card' | 'fine' | 'visitor' | 'committee' | 'egg' }
  /** Player to player, but not rent. */
  | { e: 'pay'; from: string; to: string; amount: number; why: 'card' | 'rishta' | 'qabza' | 'pick' }
  | { e: 'rent'; from: string; to: string; place: string; amount: number; size: Size; streak: number }
  | { e: 'noRent'; who: string; place: string; why: 'dark' | 'bijli' | 'free' | 'visitor' }
  | { e: 'bought'; who: string; place: string; price: number }
  | { e: 'skipped'; who: string; place: string }
  | { e: 'cityFull'; who: string; city: CityId }
  | { e: 'upgrade'; who: string; place: string; level: 1 | 2 | 3; price: number }
  | { e: 'sold'; who: string; place: string; level: number; amount: number }
  | { e: 'qabza'; who: string; owner: string; place: string }
  | { e: 'duelRoll'; who: string; roll: number }
  | { e: 'qabzaEnd'; who: string; owner: string; place: string; won: boolean; rolls: Record<string, number> }
  | { e: 'offer'; trade: TradeOffer }
  | { e: 'offerEnd'; trade: TradeOffer; how: 'done' | 'refused' | 'timeout' | 'withdrawn' }
  | { e: 'broke'; who: string; owed: number }
  | { e: 'bankrupt'; who: string }
  | { e: 'fiveLeft' }
  | { e: 'over'; ranking: Rank[] };
