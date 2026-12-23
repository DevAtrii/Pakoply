import type { Ask, Deed, GameEvent, Player, TradeOffer } from '../../engine/types';
import { CITY_IDS } from '../../content/cities';
import { PLAYER_COLORS } from '../../content/colors';
import { placeById } from '../../content/places';
import type { CityId } from '../../content/types';

/** Pure helpers for the screen's overlay. No browser code, so all of it can be tested. */

/** Looks things up for the drawings. */
export interface Table {
  player(id: string): Player;
  color(id: string): string;
  /** What a place earns. With `buyer`: what it would earn if that player owned it. */
  rentOf(place: string, buyer?: string): number;
  priceOf(place: string): number;
  /** The amounts in a text from the lists, changed to what they are in this game. */
  fair(text: string): string;
}
/** A point on the overlay, in pixels from its top left corner. */
export interface Spot {
  x: number;
  y: number;
}

/** How long the committee wheel turns, in ms. The announcer screams while it does, which takes 3.3 seconds. */
export const WHEEL_SPIN = 3200;
/**
 * Rents going up, in ms. First time: the strokes of the pump, when the price tag gets away and when it has left.
 * After that it is one quick puff (`again`).
 */
export const MEHNGAI = { strokes: [600, 1040, 1450, 1830, 2180], release: 2720, gone: 3850, again: 380 } as const;
/** Ek, do, teen: how many times the auctioneer has called, 0 to 3, with this many ms left. A new bid (8 seconds) takes it back to 0. */
export const callOf = (left: number): number => (left <= 2000 ? 3 : left <= 4000 ? 2 : left <= 6000 ? 1 : 0);
/** Payments that come from everyone in turn. */
export const SERIES = 320;
/** A painting coming alive takes 2600 ms, and its last picture stays for a blink. */
export const JOKE = 3000;
/** A finished deal keeps its places on the table this long, so their paintings can play before they change sides. */
export const DEAL_HOLDS = 2500;
export const placesIn = ({ give, get }: TradeOffer): number => give.places.length + get.places.length;
/** In ms. A moment without its own picture here lasts 0, and only the board plays it. The others stay between 600 and 2500, except `SERIES`, the wheel, the first Mehngai, the end of an auction, and moments that wait for `JOKE`. */
export function lasts(event: GameEvent): number {
  switch (event.e) {
    case 'move':
    case 'fly':
    case 'bid': // Nothing waits for a bid. Its picture lives on its own.
      return 0;
    case 'special':
      return { chai: 1700, naka: 1400, loadshedding: 0, rishta: 1800, committee: 1100 }[event.special];
    case 'rent':
      return { small: 1500, big: 2000, tabahi: JOKE }[event.size];
    case 'dice':
      return event.total >= 11 ? 1800 : 1400;
    case 'dark':
      return event.on ? 2000 : 1400;
    // One player after another pays into these, so they follow each other quickly and overlap.
    case 'bank':
      return event.why === 'committee' && event.amount < 0 ? SERIES : event.why === 'gate' ? 650 : 950;
    case 'pay':
      return event.why === 'rishta' || event.why === 'card' ? SERIES : 1000;
    case 'mehngai':
      return event.first ? 4200 : 1500;
    case 'bankrupt':
      return event.left ? 1300 : 2500;
    case 'offerEnd':
      return event.how === 'done' && placesIn(event.trade) ? DEAL_HOLDS + 1100 : { done: 1800, refused: 1500, timeout: 1400, withdrawn: 900 }[event.how];
    case 'auctionEnd':
      return { sold: 3100, nobody: 2800, withdrawn: 1200 }[event.how];
    default:
      return {
        start: 2300, turn: 1000, missed: 1300, gate: 1000, card: 2500, paper: 2500, committee: WHEEL_SPIN + 1500, noRent: 1400,
        bought: JOKE, skipped: 800, cityFull: JOKE, upgrade: JOKE, sold: 1300, qabza: 2200, duelRoll: 800, qabzaEnd: 3300,
        offer: 1500, auction: 1900, broke: 1700, fiveLeft: 1900, over: 2500,
      }[event.e];
  }
}
/** When the money and deeds on the strips change, in ms after the moment starts, so they move exactly with their picture. */
export function landsAt(event: GameEvent): number {
  switch (event.e) {
    case 'bank':
      return event.amount > 0 ? 300 : 80;
    case 'rent':
      return { small: 600, big: 750, tabahi: 900 }[event.size];
    case 'bought':
      return 400;
    case 'pay':
      return 300;
    case 'upgrade':
    case 'missed':
      return 350;
    case 'sold':
      return 550;
    case 'qabzaEnd':
      return 800;
    case 'offerEnd':
      return event.how === 'done' && placesIn(event.trade) ? DEAL_HOLDS + 450 : 800;
    case 'auctionEnd':
      return event.how === 'sold' ? 1300 : 0;
    case 'mehngai':
      return event.first ? MEHNGAI.gone : 1300;
    case 'bankrupt':
      return 900;
    default:
      return 0;
  }
}
/** The dice are thrown on the board, which takes at most 2.2 seconds. The total waits this long for them unless it is told when they lie still. */
export const DICE_SETTLE = 2200;

/** 65,000 becomes 1:05. The last minute counts plain seconds. */
export function clock(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return seconds < 60 ? `${seconds}` : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
export const isLast = (ms: number | null): boolean => ms !== null && ms > 0 && ms <= 59_000;

/** How far the wheel turns, in degrees, so that slice `index` stops under the pointer at the top. `lean` moves the stop inside the slice, -1 to 1. */
export function wheelTurn(count: number, index: number, spins = 5, lean = 0): number {
  const slice = 360 / count;
  return 360 * spins - (index + 0.5 + Math.max(-1, Math.min(1, lean)) * 0.36) * slice;
}
export function sliceAt(count: number, turned: number): number {
  const at = (((-turned % 360) + 360) % 360) / (360 / count);
  return Math.min(count - 1, Math.floor(at));
}

/** One entry per owned place, city by city, for the small marks on a strip. */
export function marksOf(deeds: Record<string, Deed>, who: string): { city: CityId; levels: number[]; full: boolean }[] {
  const mine = Object.entries(deeds).filter(([, deed]) => deed.owner === who);
  return CITY_IDS.flatMap((city) => {
    const levels = mine.filter(([place]) => placeById(place).city === city).map(([, deed]) => deed.level as number).sort((a, b) => b - a);
    return levels.length ? [{ city, levels, full: levels.length >= 4 }] : [];
  });
}

/** Shades of a name plate must stay readable, so every player colour is used with dark text. */
export const colorOf = (player: Player | undefined): string => PLAYER_COLORS[(player?.color ?? 0) % PLAYER_COLORS.length];

/** The same tidy "random" numbers every time, so a moment looks the same on every screen. */
export function scatter(seed: number): number {
  const wave = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return wave - Math.floor(wave);
}

export type TaskIcon = 'dice' | 'deed' | 'paper' | 'hand' | 'wallet' | 'think' | 'lock';
/** What everybody is waiting for, in one icon and a few words. */
export function taskOf(ask: Ask): { icon: TaskIcon; text: string; amount?: number } | null {
  switch (ask.ask) {
    case 'roll':
      return { icon: 'dice', text: ask.choose ? 'Number chuno!' : 'Paansa phenko!' };
    case 'buy':
      return { icon: 'deed', text: placeById(ask.place).name, amount: ask.price };
    case 'paper':
      return { icon: 'paper', text: 'Kaghaz chuno!' };
    case 'pick':
      return { icon: 'hand', text: 'Kaun dega?', amount: ask.amount };
    case 'raise':
      return { icon: 'wallet', text: 'Paise lao!', amount: ask.owed };
    case 'duel':
      return { icon: 'lock', text: 'Qabza!' };
    case 'end':
      return ask.sell && !ask.upgrades.length && !ask.qabza.length ? { icon: 'deed', text: 'Aage bechoge?' } : { icon: 'think', text: 'Aur kuch?' };
    default:
      return null;
  }
}
