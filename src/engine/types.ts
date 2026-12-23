import type { BoardShape } from '../content/boards';
import type { DiceSkinId } from '../content/dice';
import type { CityId, SpecialId, Tile } from '../content/types';
import type { VehicleId } from '../content/vehicles';

/** Everything the rules know. Plain data, so it can be saved, sent and tested. */

export interface Rules {
  minutes: number | null;
  trades: boolean;
  tradeLimit: number | null;
  /** After buying a place the turn waits, so it can be sold on at once. Otherwise trades only start from a player's own cards. */
  tradeAfterBuy?: boolean;
  /** Players may offer money for a place somebody else owns. True when left out. */
  buyOffers?: boolean;
  /** Rounds a player waits after starting a trade before starting the next one. 0 when left out. */
  tradeRest?: number;
  startMoney: number;
  /** Minutes of play after which rents start to rise, or null for never. Brings a game without a clock to an end. */
  riseAfter?: number | null;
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
  /** The round from which this player may start a trade again. */
  tradeFrom?: number;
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

/** One place for sale to everybody. The highest bid when time runs out gets it. */
export interface Auction {
  from: string;
  place: string;
  /** The lowest first bid. */
  floor: number;
  best: { who: string; amount: number } | null;
  /** Players who do not want it. */
  passed: string[];
  /** Milliseconds until it is decided. Every bid adds a little time. */
  left: number;
  /** Milliseconds until it is decided whatever happens, so nobody can hold up the game. */
  most: number;
}

/** What the money is owed for. `all` means it is shared equally between these players. */
export interface Debt {
  why: 'rent' | 'fine' | 'card';
  place?: string;
  all?: string[];
}

/** What the game is waiting for. Exactly one at a time, and only `who` can answer it. */
export type Ask =
  | { ask: 'roll'; who: string; choose: boolean }
  | { ask: 'buy'; who: string; place: string; price: number; canPay: boolean }
  | { ask: 'paper'; who: string }
  | { ask: 'pick'; who: string; amount: number; from: string[] }
  /** Owes more than they have. Sell something, or go out if nothing is left. */
  | { ask: 'raise'; who: string; owed: number; to: string | null; debt?: Debt }
  /** End of the turn. Each list holds places that can be used right now. `sell` was bought this turn and may be sold on at once. */
  | { ask: 'end'; who: string; upgrades: string[]; qabza: string[]; sell?: string }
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
  shape: BoardShape;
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
  /** Trades and auctions started this turn, by anyone. The clock stops for each one, so only MAX_OFFERS are allowed. */
  offers?: number;
  /** The place bought this turn. */
  bought?: string | null;
  ask: Ask;
  /** Never open together with an auction. */
  trade: TradeOffer | null;
  auction?: Auction | null;
  /** The lights are out until this round. */
  darkUntil: number | null;
  /** Whose turn (index into `players`) in round `darkUntil` brings the light back, so it is always one full round. */
  darkTurn?: number;
  /** Players who are out, first one out first. Used for the final ranking. */
  gone?: string[];
  /** Playing time left in milliseconds, or null when there is no clock. */
  left: number | null;
  /** Time played so far in milliseconds, without pauses and trades. */
  played?: number;
  /** Mehngai: how many percent higher all rents are now. Changes only between rounds. */
  rise?: number;
  paused: boolean;
  ranking: Rank[] | null;
}
/** What everyone may see. */
export type GameView = Omit<GameState, 'rng'> & {
  /** Players whose trade waits for a good moment. Filled in by the TV, not by the rules. */
  lined?: string[];
};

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
  /** Puts one place up for sale to everybody. */
  | { a: 'auction'; place: string; floor: number }
  | { a: 'bid'; amount: number }
  | { a: 'pass' }
  /** The seller takes the best bid without waiting. */
  | { a: 'sold' }
  /** Takes back an offer, or an auction nobody has bid in. */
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
  | { e: 'auction'; auction: Auction }
  /** `auction` already holds this bid. */
  | { e: 'bid'; who: string; amount: number; auction: Auction }
  | { e: 'auctionEnd'; auction: Auction; how: 'sold' | 'nobody' | 'withdrawn' }
  | { e: 'broke'; who: string; owed: number }
  /** Out of the game: what they had is gone. `left` when they were removed and did not go broke. */
  | { e: 'bankrupt'; who: string; left?: boolean }
  | { e: 'fiveLeft' }
  /** All rents went up, between two rounds. `percent` is the total above normal. */
  | { e: 'mehngai'; percent: number; first: boolean }
  | { e: 'over'; ranking: Rank[] };

/**
 * Why a request was refused. `step` means not now, `place` means that place cannot be used for this.
 * For trades: `limit` is no trades left in this game, `soon` is still resting, `busy` is enough trades for this turn.
 */
export type Why = 'bad' | 'who' | 'over' | 'paused' | 'turn' | 'step' | 'money' | 'place' | 'trade' | 'off' | 'limit' | 'soon' | 'busy' | 'empty';
