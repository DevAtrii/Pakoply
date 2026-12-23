import { speak } from '../audio/mixer';
import { cardById } from '../content/cards';
import { lineById } from '../content/lines';
import type { CityId } from '../content/types';
import { priceOf } from '../engine/game';
import type { GameEvent, GameView } from '../engine/types';

/** Picks what the announcer says. One line at a time, never the same one twice within a few turns. */

const CITY_LINES: Record<CityId, string[]> = {
  lahore: ['L1', 'L2', 'L3', 'L4'],
  karachi: ['K1', 'K2', 'K3', 'K4'],
  faisalabad: ['F1', 'F2', 'F3', 'F4'],
  multan: ['M1', 'M2', 'M3', 'M4'],
  islamabad: ['I1', 'I2', 'I3', 'I4'],
};
/** Lines kept away from being repeated. */
const REMEMBER = 14;

interface Pick {
  ids: string[];
  chance: number;
  /** Said instead of `ids` one time in five, so it stays a surprise. */
  rare?: string;
}
const RARE = 0.2;

/** `chance` is how often it speaks when that happens, so common events do not get tiring. */
export function linesFor(event: GameEvent, view: GameView): Pick | null {
  const cityOf = (tile: number) => view.tiles[tile].city;
  switch (event.e) {
    case 'start': return { ids: ['V08'], chance: 1 };
    case 'turn': return { ids: ['V09', 'V10'], chance: 0.3 };
    case 'dice': {
      if (event.dice.length === 2 && event.total >= 11) return { ids: ['V12'], chance: 1 };
      return event.total <= 3 ? { ids: ['V13'], chance: 0.8 } : null;
    }
    case 'move': return cityOf(event.from) !== cityOf(event.to) ? { ids: CITY_LINES[cityOf(event.to)], chance: 0.45 } : null;
    case 'bought': return { ids: ['V14', 'V15'], chance: 0.6 };
    case 'skipped': return { ids: ['V17'], chance: 0.5 };
    case 'rent': return event.size === 'tabahi' ? { ids: ['V19'], chance: 1 } : { ids: ['V18', 'V20'], chance: 0.55 };
    case 'upgrade': return { ids: ['V21'], chance: 0.7 };
    case 'cityFull': return { ids: ['V22'], chance: 1 };
    case 'offer': return { ids: tradeLine(event)!, chance: 1 };
    case 'offerEnd':
    case 'auction':
    case 'auctionEnd': {
      const ids = tradeLine(event);
      return ids && { ids, chance: 1 };
    }
    // Only a bid far above the price of the place is worth a comment.
    case 'bid': return event.amount >= priceOf(view, event.auction.place) * 1.5 ? { ids: ['V51'], chance: 0.8 } : null;
    case 'qabza': return { ids: ['V28'], chance: 1 };
    case 'qabzaEnd': return { ids: [event.won ? 'V29' : 'V30'], chance: 1 };
    case 'special': {
      const ids = { chai: ['V37'], naka: ['V31'], loadshedding: [], rishta: ['V35'], committee: [] }[event.special];
      return ids.length ? { ids, chance: 0.9 } : null;
    }
    case 'committee': return { ids: ['V44'], chance: 1 };
    case 'paper': {
      if (event.result === 'fine') return null;
      return event.result === 'free' ? { ids: ['V32'], chance: 1 } : { ids: ['V31', 'V42'], chance: 1, rare: 'V43' };
    }
    case 'dark': return { ids: [event.on ? 'V33' : 'V34'], chance: 1 };
    case 'card': return { ids: CITY_LINES[cardById(event.card).city], chance: 0.3 };
    case 'broke': return { ids: ['V38'], chance: 1 };
    case 'bankrupt': return { ids: ['V39'], chance: 1 };
    case 'mehngai': return { ids: ['V45'], chance: event.first ? 1 : 0.25 };
    case 'fiveLeft': return { ids: ['V40'], chance: 1 };
    case 'over': return { ids: ['V41'], chance: 1 };
    default: return null;
  }
}

/** What is said about a trade, on the TV and on the phones of the two who trade. */
export function tradeLine(event: GameEvent): string[] | null {
  if (event.e === 'offer') return event.trade.give.places.length ? ['V23'] : ['V50'];
  if (event.e === 'offerEnd') return event.how === 'withdrawn' ? null : [{ done: 'V24', refused: 'V25', timeout: 'V26' }[event.how]];
  if (event.e === 'auction') return ['V46'];
  if (event.e === 'auctionEnd') return event.how === 'withdrawn' ? null : [event.how === 'sold' ? 'V48' : 'V49'];
  return null;
}

const recent: string[] = [];
let talking = false;
let rate = 1;

/** How fast lines are spoken from now on. 1 is normal. */
export const setVoiceSpeed = (speed: number): void => void (rate = speed);

/** The one line waiting for its turn, and when it is too old to be funny. */
let next: { ids: string[]; until: number } | null = null;

/** Says one of these lines. If another is being said, it waits up to `patience` milliseconds, or is dropped. */
export function say(ids: string[], chance = 1, patience = 0): void {
  if (Math.random() > chance) return;
  if (talking) {
    if (patience) next = { ids, until: Date.now() + patience };
    return;
  }
  const fresh = ids.filter((id) => !recent.includes(id) && lineById.has(id));
  // A line that must be heard, such as the winner's, may repeat. Others stay quiet instead.
  const pool = fresh.length ? fresh : chance === 1 ? ids : [];
  const id = pool[Math.floor(Math.random() * pool.length)];
  if (!id) return;
  recent.push(id);
  if (recent.length > REMEMBER) recent.shift();
  talking = true;
  void speak(`${import.meta.env.BASE_URL}voice/${id}.mp3`, rate).finally(() => {
    talking = false;
    const waiting = next;
    next = null;
    if (waiting && Date.now() < waiting.until) say(waiting.ids);
  });
}
export function announce(event: GameEvent, view: GameView): void {
  const lines = linesFor(event, view);
  if (lines?.rare && Math.random() < RARE) say([lines.rare]);
  else if (lines) say(lines.ids, lines.chance);
}
/** Lines that belong to the end of an animation: who won the pot is only known once the wheel stops. */
export function announceAfter(event: GameEvent): void {
  if (event.e === 'committee') say(['V36'], 1, 3000);
}

const SLOW_AFTER = 20_000;
const HURRY_AT = 6000;
const BAD_PING = 300;
const PING_AGAIN = 240_000;
/** What the game waits for, since when, and what was already said about it. */
let step = '';
let since = 0;
const told = new Set<string>();
let limits = -1;
let pinged = -PING_AGAIN;
const once = (key: string, ids: string[], chance: number, patience = 0): void => {
  if (told.has(key)) return;
  told.add(key);
  say(ids, chance, patience);
};

/** Lines for things that are no event: someone thinks too long or cannot pay, or an auction is almost over. Call it whenever the game changes. */
export function notice(view: GameView, live: boolean, now = Date.now()): void {
  const { ask, auction, trade, rules } = view;
  const key = auction ? `auction ${auction.place} ${auction.from}` : trade ? 'trade' : `${view.round} ${ask.ask} ${ask.who}`;
  if (key !== step || !live) {
    if (key !== step) told.clear();
    step = key;
    since = now;
  }
  // Counting starts with the first look, so a restored game stays quiet.
  const full = rules.tradeLimit === null ? 0 : view.players.filter(({ trades }) => trades >= rules.tradeLimit!).length;
  if (limits >= 0 && full > limits) say(['V27'], 1, 5000);
  limits = full;
  if (!live || view.paused) return;
  if (auction) {
    if (auction.best && auction.left <= HURRY_AT) once('hurry', ['V47'], 1);
  } else if (!trade && ask.who !== null) {
    if (ask.ask === 'buy' && !ask.canPay) once('poor', ['V16'], 0.8, 2500);
    if (now - since >= SLOW_AFTER) once('slow', ['V11'], 1);
  }
}
/** A joke about a slow connection, now and then. */
export function slowNet(rtts: (number | null)[], now = Date.now()): void {
  if (now - pinged < PING_AGAIN || !rtts.some((rtt) => rtt !== null && rtt > BAD_PING)) return;
  pinged = now;
  say(['V06'], 1, 3000);
}
