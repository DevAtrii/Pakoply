import { cardById } from '../../content/cards';
import { CITIES, CITY_IDS, SPECIALS } from '../../content/cities';
import { rupees } from '../../content/money';
import { placeById } from '../../content/places';
import type { CityId } from '../../content/types';
import { bidStep, nextBid, tradeStop } from '../../engine/game';
import type { Ask, Auction, Basket, GameEvent, GameView, Player, TradeOffer } from '../../engine/types';
import type { ArtId } from './art';

/** Everything the phone works out for itself. No drawing here, so it can be tested. */

export const playerOf = (game: GameView, id: string | null): Player | undefined => game.players.find((player) => player.id === id);

/** The city whose dice the player throws: the one they stand in. */
export const cityAt = (game: GameView, tile: number): CityId => game.tiles[tile]?.city ?? CITY_IDS[0];

export interface CityHand {
  city: CityId;
  mine: { place: string; level: number }[];
  /** Places of this city in this game. */
  all: number;
}
export function handOf(game: GameView, id: string): CityHand[] {
  const hands = new Map<CityId, CityHand>();
  for (const tile of game.tiles) {
    if (tile.kind !== 'place') continue;
    const hand = hands.get(tile.city) ?? { city: tile.city, mine: [], all: 0 };
    hand.all += 1;
    const deed = game.deeds[tile.place];
    if (deed?.owner === id) hand.mine.push({ place: tile.place, level: deed.level });
    hands.set(tile.city, hand);
  }
  return [...hands.values()].filter((hand) => hand.mine.length > 0);
}
export const placesOf = (game: GameView, id: string): string[] => handOf(game, id).flatMap((hand) => hand.mine.map(({ place }) => place));

/** The question this player has to answer now, or null. */
export function askedOf(game: GameView, you: string): Ask | null {
  const { ask } = game;
  if (game.trade || game.auction || game.paused) return null;
  if (ask.ask === 'duel') return you in ask.rolls || ask.who === you || ask.owner === you ? ask : null;
  return ask.who === you ? ask : null;
}

/**
 * Changes whenever an answer has had an effect. Until then the buttons stay locked, so one tap is one action.
 * The game clock is left out on purpose, because it changes every second.
 */
export function decisionKey(game: GameView, you: string): string {
  const { ask, trade, auction, turn, round } = game;
  const deeds = placesOf(game, you).map((place) => `${place}${game.deeds[place].level}`);
  // Somebody else passing is no news for a bid that is still on its way.
  const sale = auction && [auction.from, auction.place, auction.best, auction.passed.includes(you)];
  return JSON.stringify([ask, trade && [trade.from, trade.to, trade.give, trade.get], sale, turn, round, playerOf(game, you)?.money, deeds]);
}

/* Trading */

export type NoTrade = NonNullable<ReturnType<typeof tradeStop>>;
/** Said beside a picture. Nothing for `off`, because then the host has no trading in this game at all. `soon` says how many rounds instead. */
export const NO_TRADE: Record<NoTrade, string> = { off: '', who: 'Nobody can trade', limit: 'No trades left', soon: 'Rest first', busy: 'Not this turn' };
export interface TradeRoom {
  /** A trade can be asked for now. Too many trades in this turn is no reason, because then it waits in line. */
  ok: boolean;
  why: NoTrade | null;
  /** Trades this player has left, or null for no limit. */
  left: number | null;
  /** Rounds still to rest. */
  rounds: number;
}
const leftFor = (game: GameView, player: Player): number | null => (game.rules.tradeLimit === null ? null : Math.max(0, game.rules.tradeLimit - player.trades));
export const partnersOf = (game: GameView, you: string): Player[] => game.players.filter((player) => player.id !== you && !player.out && leftFor(game, player) !== 0);
/** In debt the turn cannot end before the money is there, so waiting in line for the next turn would last forever. */
export const inDebt = (game: GameView, you: string): boolean => game.ask.ask === 'raise' && game.ask.who === you;
export function tradeRoom(game: GameView, you: string): TradeRoom {
  const me = playerOf(game, you);
  const why = tradeStop(game, you);
  const rounds = why === 'soon' ? Math.max(1, (me?.tradeFrom ?? 0) - game.round) : 0;
  return { ok: why === null || (why === 'busy' && !inDebt(game, you)), why, left: me ? leftFor(game, me) : 0, rounds };
}
/** What stands beside the picture when there is no trade. */
export const whyNot = ({ why, rounds }: TradeRoom): string => (why === 'soon' ? `${rounds} ${rounds === 1 ? 'round' : 'rounds'}` : why ? NO_TRADE[why] : '');
/** Offering money for somebody else's place. The host can turn this off on its own. */
export const mayBuy = ({ rules }: GameView): boolean => rules.trades && rules.buyOffers !== false;

/** The most anybody else could pay right now. A higher lowest price would only be refused. */
export const deepest = (game: GameView, you: string): number => partnersOf(game, you).reduce((most, { money }) => Math.max(most, money), 0);
/** Where the lowest price starts: about half of what the place is worth. */
export function firstPrice(worth: number, most: number, step: number): number {
  const half = Math.round(worth / 2 / step) * step;
  return Math.max(step, Math.min(half, Math.floor(most / step) * step));
}
/** One press on plus or minus. It lands on round numbers, except at the very end of the purse. */
export function nudge(amount: number, by: number, least: number, most: number): number {
  const size = Math.abs(by);
  const next = by > 0 ? Math.floor(amount / size) * size + size : Math.ceil(amount / size) * size - size;
  return Math.max(least, Math.min(most, next));
}

export interface Sale {
  place: string;
  money: number;
  buyer: string;
  seller: string;
}
/** One place for money and nothing else, so it can be told as a sale instead of two baskets. */
export function saleOf({ from, to, give, get }: TradeOffer): Sale | null {
  const plain = (thing: Basket, cash: Basket) => thing.places.length === 1 && !thing.money && cash.money > 0 && !cash.places.length;
  if (plain(get, give)) return { place: get.places[0], money: give.money, buyer: from, seller: to };
  if (plain(give, get)) return { place: give.places[0], money: get.money, buyer: to, seller: from };
  return null;
}

/** What lies open over the game while a player looks at places and makes a trade. */
export type Sheet =
  /** An own place, with the ways to sell it. */
  | { on: 'mine'; place: string }
  /** The lowest price, before it opens for all. */
  | { on: 'all'; place: string }
  /** Two baskets with one player. The place, if any, already lies in the first. */
  | { on: 'one'; place?: string }
  /** What somebody else owns. */
  | { on: 'theirs'; who: string }
  /** Money for a place of theirs. */
  | { on: 'buy'; place: string };
/** The game goes on under an open sheet, so the place or the player may be gone by now. */
export function sheetStands(game: GameView, you: string, sheet: Sheet): boolean {
  if (sheet.on === 'theirs') return playerOf(game, sheet.who)?.out === false;
  if (sheet.place === undefined) return true;
  const owner = game.deeds[sheet.place]?.owner;
  return sheet.on === 'buy' ? owner !== undefined && owner !== you : owner === you;
}

/* Open for all */

/** What this phone can do in an auction. `lead` has the best bid, `poor` cannot pay the next one, `limit` has no trades left. */
export type Seat = 'seller' | 'lead' | 'bid' | 'passed' | 'poor' | 'limit';
export function seatIn(game: GameView, auction: Auction, you: string): Seat {
  const me = playerOf(game, you);
  if (auction.from === you) return 'seller';
  if (auction.best?.who === you) return 'lead';
  if (!me || me.out || leftFor(game, me) === 0) return 'limit';
  if (me.money < nextBid(game, auction)) return 'poor';
  return auction.passed.includes(you) ? 'passed' : 'bid';
}
export interface Raise {
  /** On top of the best bid. Null for the lowest price itself, when nobody has bid. */
  plus: number | null;
  amount: number;
  can: boolean;
}
/** Three quick bids. The first is always the lowest one the rules take. */
export function raisesFor(game: Pick<GameView, 'rules'>, auction: Auction, money: number): Raise[] {
  const next = nextBid(game, auction);
  const step = bidStep(game);
  return [step, 5 * step, 10 * step].map((plus, i) => {
    const amount = i === 0 ? next : (auction.best?.amount ?? auction.floor) + plus;
    return { plus: i === 0 && !auction.best ? null : plus, amount, can: amount <= money };
  });
}
/** You had the best bid, and now somebody else has it. */
export const outbid = (before: Auction | null | undefined, now: Auction | null | undefined, you: string): boolean =>
  before?.best?.who === you && !!now?.best && now.best.who !== you && now.from === before.from && now.place === before.place;

export const emptyBasket = (): Basket => ({ money: 0, places: [] });
export const isEmpty = (basket: Basket): boolean => basket.money <= 0 && basket.places.length === 0;

export type Tone = 'bad' | 'poor' | 'even' | 'good' | 'great';
export interface Fair {
  /** -1: you give far more. 1: you get far more. */
  tilt: number;
  tone: Tone;
}
/** Only a hint. A place that completes a city can be worth far more to someone. */
export function fairness(giving: number, getting: number): Fair {
  const most = Math.max(giving, getting);
  if (most <= 0) return { tilt: 0, tone: 'even' };
  const tilt = (getting - giving) / most;
  const tone = tilt < -0.45 ? 'bad' : tilt < -0.15 ? 'poor' : tilt <= 0.15 ? 'even' : tilt <= 0.45 ? 'good' : 'great';
  return { tilt, tone };
}
export const basketValue = (basket: Basket, valueOf: (place: string) => number): number => basket.money + basket.places.reduce((sum, place) => sum + valueOf(place), 0);

/** What a player sees when they owe more than they have. */
export function owing(have: number, owed: number): { missing: number; share: number } {
  return { missing: Math.max(0, owed - have), share: owed <= 0 ? 1 : Math.min(1, Math.max(0, have / owed)) };
}

/** `24` minutes, or `4:09` in the last five. */
export function clockText(left: number): string {
  const seconds = Math.max(0, Math.ceil(left / 1000));
  if (seconds > 300) return `${Math.ceil(seconds / 60)} min`;
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

/* What is happening, in one picture, a few words and an amount */

export interface Story {
  art: ArtId;
  /** Whose vehicle is shown, and who is on the other side. */
  who: string | null;
  other?: string;
  text: string;
  amount?: number;
  mood: 'good' | 'bad' | 'odd' | 'calm';
  place?: string;
  /** The result is still secret, because the TV has not shown it yet. */
  secret?: boolean;
}

/** Player to player, or bank to player: good when money comes to you. */
const moodFor = (you: string, from: string | null, to: string | null): Story['mood'] => (to === you ? 'good' : from === you ? 'bad' : 'calm');

/** Words that read well after "You" as well as after a name. */
const BANK: Record<Extract<GameEvent, { e: 'bank' }>['why'], string> = { gate: 'Gate money', chai: 'Chai money', card: 'Card money', fine: 'Fine', visitor: 'Guest money', committee: 'Committee', egg: 'A gift!' };
const PAID: Record<Extract<GameEvent, { e: 'pay' }>['why'], string> = { card: 'Card money', rishta: 'Salami', qabza: 'Qabza money', pick: 'Jugat money' };

export function storyOf(event: GameEvent, game: GameView, you: string): Story {
  const place = 'place' in event ? event.place : undefined;
  const named = place ? placeById(place).name : '';
  switch (event.e) {
    case 'start':
      return { art: 'dice', who: null, text: 'Game on!', mood: 'good' };
    case 'turn':
      return { art: 'dice', who: event.who, text: event.who === you ? 'Your turn' : 'Next turn', mood: event.who === you ? 'good' : 'calm' };
    case 'missed':
      return { art: 'wait', who: event.who, text: 'Turn missed', mood: 'bad' };
    case 'dice':
      return { art: 'dice', who: event.who, text: 'Throwing', mood: 'calm', secret: true };
    case 'move':
      return { art: 'road', who: event.who, text: event.steps < 0 ? `Back ${-event.steps}` : `${event.steps} ahead`, mood: event.steps < 0 ? 'bad' : 'calm' };
    case 'fly':
      return { art: 'swap', who: event.who, text: 'New spot!', mood: 'odd' };
    case 'gate':
      return { art: 'gate', who: event.who, text: CITIES[event.city].name, mood: 'good' };
    case 'card': {
      const card = cardById(event.card);
      return { art: 'card', who: event.who, text: card.title, mood: card.mood };
    }
    case 'special':
      return { art: event.special, who: event.who, text: SPECIALS[event.special].name, mood: 'odd' };
    case 'paper':
      return { art: 'paper', who: event.who, text: 'What is inside?', mood: 'odd', secret: true };
    case 'dark':
      return { art: 'loadshedding', who: null, text: event.on ? 'Batti gayi! No rent' : 'Batti aa gayi!', mood: event.on ? 'bad' : 'good' };
    case 'committee':
      return { art: 'committee', who: null, text: 'Who gets the pot?', amount: event.pot, mood: 'odd', secret: true };
    case 'bank':
      return { art: event.why === 'fine' ? 'fine' : event.why === 'chai' ? 'chai' : event.why === 'gate' ? 'gate' : event.why === 'committee' ? 'committee' : 'notes', who: event.who, text: BANK[event.why], amount: event.amount, mood: event.amount < 0 ? 'bad' : 'good' };
    case 'pay':
      return { art: event.why === 'rishta' ? 'rishta' : 'notes', who: event.from, other: event.to, text: PAID[event.why], amount: event.amount, mood: moodFor(you, event.from, event.to) };
    case 'rent':
      return { art: 'notes', who: event.from, other: event.to, text: 'Rent', amount: event.amount, place, mood: moodFor(you, event.from, event.to) };
    case 'noRent':
      return { art: event.why === 'dark' || event.why === 'bijli' ? 'loadshedding' : 'free', who: event.who, text: 'No rent!', place, mood: event.who === you ? 'good' : 'calm' };
    case 'bought':
      return { art: 'stamp', who: event.who, text: named, amount: -event.price, place, mood: 'good' };
    case 'skipped':
      return { art: 'no', who: event.who, text: `Skipped ${named}`, place, mood: 'calm' };
    case 'cityFull':
      return { art: 'crown', who: event.who, text: `All of ${CITIES[event.city].name}!`, mood: 'good' };
    case 'upgrade':
      return { art: 'build', who: event.who, text: CITIES[placeById(event.place).city].buildings[event.level - 1], amount: -event.price, place, mood: 'good' };
    case 'sold':
      return { art: 'sell', who: event.who, text: `Sold ${named}`, amount: event.amount, place, mood: 'calm' };
    case 'qabza':
      return { art: 'qabza', who: event.who, other: event.owner, text: 'Qabza!', place, mood: event.owner === you ? 'bad' : 'odd' };
    case 'duelRoll':
      return { art: 'dice', who: event.who, text: '1 die each', mood: 'odd', secret: true };
    case 'qabzaEnd':
      return { art: event.won ? 'qabza' : 'no', who: event.who, other: event.owner, text: event.won ? 'Qabza done!' : 'Qabza failed', place, mood: (event.won ? event.who : event.owner) === you ? 'good' : (event.won ? event.owner : event.who) === you ? 'bad' : 'odd' };
    case 'offer':
      return { art: 'trade', who: event.trade.from, other: event.trade.to, text: 'Trade!', mood: 'odd' };
    case 'offerEnd': {
      const end = { done: ['shake', 'Deal!'], refused: ['no', 'No deal'], timeout: ['clock', 'Too late'], withdrawn: ['back', 'Taken back'] } as const;
      const [art, text] = end[event.how];
      return { art, who: event.trade.from, other: event.trade.to, text, mood: event.how === 'done' ? 'good' : 'bad' };
    }
    case 'auction':
      return { art: 'boli', who: event.auction.from, text: 'Open for all!', amount: event.auction.floor, place: event.auction.place, mood: 'odd' };
    case 'bid':
      return { art: 'notes', who: event.who, text: placeById(event.auction.place).name, amount: event.amount, place: event.auction.place, mood: event.who === you ? 'good' : 'calm' };
    case 'auctionEnd': {
      const { from, place, best } = event.auction;
      if (event.how === 'sold' && best) return { art: 'crown', who: best.who, text: 'Sold!', amount: best.amount, place, mood: best.who === you || from === you ? 'good' : 'calm' };
      return event.how === 'withdrawn' ? { art: 'back', who: from, text: 'Taken back', place, mood: 'calm' } : { art: 'no', who: from, text: 'No bids', place, mood: from === you ? 'bad' : 'calm' };
    }
    case 'broke':
      return { art: 'wallet', who: event.who, text: 'Out of money', amount: -event.owed, mood: 'bad' };
    case 'bankrupt':
      return event.left ? { art: 'back', who: event.who, text: 'Left the game', mood: 'calm' } : { art: 'broke', who: event.who, text: 'Diwaliya!', mood: 'bad' };
    case 'fiveLeft':
      return { art: 'clock', who: null, text: '5 minutes left', mood: 'odd' };
    case 'mehngai':
      return { art: 'up', who: null, text: `Mehngai! Rent +${event.percent}%`, mood: 'odd' };
    case 'over':
      return { art: 'crown', who: event.ranking[0]?.id ?? null, text: 'Asli Seth!', mood: 'good' };
  }
}

/** What the game waits for, while nothing moves on the TV. */
export function waitingOn(game: GameView): Story {
  const { ask } = game;
  const who = ask.who;
  switch (ask.ask) {
    case 'roll':
      return { art: 'dice', who, text: ask.choose ? 'Choosing a number' : 'Shaking the dice', mood: 'calm' };
    case 'buy':
      return { art: ask.canPay ? 'think' : 'wallet', who, text: placeById(ask.place).name, amount: -ask.price, place: ask.place, mood: 'calm' };
    case 'paper':
      return { art: 'paper', who, text: 'Which paper?', mood: 'odd' };
    case 'pick':
      return { art: 'eye', who, text: 'Who will pay?', amount: ask.amount, mood: 'odd' };
    case 'raise':
      return { art: 'wallet', who, text: `Owes ${rupees(ask.owed)}`, mood: 'bad' };
    case 'end':
      return { art: 'think', who, text: 'Thinking', mood: 'calm' };
    case 'duel':
      return { art: 'qabza', who, other: ask.owner, text: placeById(ask.place).name, place: ask.place, mood: 'odd' };
    case 'over':
      return { art: 'crown', who: game.ranking?.[0]?.id ?? null, text: 'Asli Seth!', mood: 'good' };
  }
}

/** How a phone buzzes. iPhones do not, so nothing may depend on it. `before` is the auction as it was until now. */
export function buzzFor(event: GameEvent, you: string, before?: Auction | null): number[] | null {
  if (event.e === 'turn') return event.who === you ? [70, 50, 70] : null;
  // Rent is not here, because its big effects buzz in step with their own pictures.
  if (event.e === 'pay') return event.from === you ? [180, 60, 180] : event.to === you ? [30, 40, 60] : null;
  if (event.e === 'bank') return event.who !== you ? null : event.amount < 0 ? [160] : [30, 40, 50];
  if (event.e === 'qabza') return event.owner === you ? [120, 60, 120, 60, 200] : null;
  if (event.e === 'offer') return event.trade.to === you ? [60, 40, 60, 40, 60] : null;
  if (event.e === 'auction') return event.auction.from === you ? null : [60, 40, 60, 40, 60];
  if (event.e === 'bid') return outbid(before, event.auction, you) ? [220] : null;
  if (event.e === 'auctionEnd') return event.how === 'sold' && (event.auction.from === you || event.auction.best?.who === you) ? [40, 40, 40, 40, 140] : null;
  if (event.e === 'bankrupt') return event.who === you ? [400] : null;
  return null;
}
