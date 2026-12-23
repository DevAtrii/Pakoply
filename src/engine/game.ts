import type { BoardShape } from '../content/boards';
import { CARDS, cardById } from '../content/cards';
import { CITY_IDS, SPECIAL_IDS } from '../content/cities';
import { DICE } from '../content/dice';
import { fair } from '../content/money';
import { PLACES, placeById } from '../content/places';
import { CITY_TILES, TILE_COUNT } from '../content/road';
import type { CityId, Effect, SpecialId, Tier, Tile } from '../content/types';
import type { VehicleId } from '../content/vehicles';
import type { Action, Auction, Basket, Debt, Deed, GameEvent, GameState, GameView, Player, Rank, Rules, Size, TradeOffer, Why } from './types';

/**
 * All the rules, as plain functions. No browser, network or 3D code.
 *
 * Money only moves with an event: `bank`, `pay`, `rent`, `bought`, `upgrade`, `sold`, or an `offerEnd` that is `done`.
 * `gate`, `committee` and `qabzaEnd` only announce. `bankrupt` gives whatever is left to the bank.
 */

const GATE_MONEY = 500;
const CHAI_MONEY = 300;
const NAKA_FINE = 500;
const RISHTA_MONEY = 200;
const COMMITTEE_SHARE = 300;
export const QABZA_LOST = 1000;
export const TRADE_MS = 30_000;
/** Time for the first bid, the least time left after a bid, and the longest an auction can take. */
export const AUCTION_MS = 20_000;
/** How long the TV waits when the only thing left to do is to sell on the place just bought. */
export const SELL_MS = 10_000;
export const BID_MS = 8_000;
const AUCTION_MOST = 75_000;
/** The smallest step between two bids. */
const BID_STEP = 100;
/** Trades and auctions that may start in one turn, by anyone. */
export const MAX_OFFERS = 2;
const FIVE_MINUTES = 5 * 60_000;
/** After this many moves by card in one turn, the vehicle still drives but the tile does nothing. */
const MOST_HOPS = 3;

const BASE_RENT = 0.12;
/** Rent grows this many times with 0, 1, 2 and 3 upgrades. */
const LEVEL_RENT = [1, 2, 3, 4.5];
/** Rent grows this many times when the owner has 1, 2, 3 or 4 places in the city. */
const CITY_RENT = [1, 1, 1.5, 2, 3];
const UPGRADE_SHARE = 0.5;
/**
 * Mehngai. Without a clock, Gate money piles up faster than rent can take it, and some games would never end.
 * So rents grow by this many percent for every minute played after `rules.riseAfter`.
 */
const MEHNGAI_PER_MINUTE = 15;

const tens = (amount: number): number => Math.round(amount / 10) * 10;
const sizeOf = (amount: number, s: GameView): Size => (amount < inGame(s, 1000) ? 'small' : amount < inGame(s, 4000) ? 'big' : 'tabahi');

interface Play {
  s: GameState;
  events: GameEvent[];
}
interface Owed {
  owed: number;
  to: string | null;
  debt?: Debt;
}

// ---- Chance ----

/** Mulberry32. The whole state is one number, so a saved game carries on with the same luck. */
function random(from: { rng: number }): number {
  from.rng = (from.rng + 0x6d2b79f5) | 0;
  let t = Math.imul(from.rng ^ (from.rng >>> 15), 1 | from.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const pickOne = <T>(from: { rng: number }, list: readonly T[]): T => list[Math.floor(random(from) * list.length)];
const die = (from: { rng: number }): number => 1 + Math.floor(random(from) * 6);
function shuffle<T>(from: { rng: number }, list: readonly T[]): T[] {
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random(from) * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

// ---- Looking things up ----

const living = (s: GameView): Player[] => s.players.filter((player) => !player.out);
const byId = (s: GameView, id: string): Player => s.players.find((player) => player.id === id)!;
const othersOf = (s: GameView, id: string): Player[] => s.players.filter((player) => !player.out && player.id !== id);
const placesOf = (s: GameView, id: string): string[] => Object.keys(s.deeds).filter((place) => s.deeds[place].owner === id);
function countIn(s: GameView, id: string, city: CityId): number {
  let count = 0;
  for (const place in s.deeds) if (s.deeds[place].owner === id && placeById(place).city === city) count += 1;
  return count;
}

const riseNow = ({ rules, played = 0 }: GameView): number =>
  rules.riseAfter == null ? 0 : Math.max(0, Math.ceil(played / 60_000 - rules.riseAfter)) * MEHNGAI_PER_MINUTE;

/** What a visitor pays there now. For a free place, what the first owner would get. Ignores darkness and cards. */
export function rentFor(state: GameView, placeId: string): number {
  const deed = state.deeds[placeId];
  const power = deed ? LEVEL_RENT[deed.level] * CITY_RENT[countIn(state, deed.owner, placeById(placeId).city)] : 1;
  return tens(priceOf(state, placeId) * BASE_RENT * power * (1 + (state.rise ?? 0) / 100));
}

/** What an amount from the lists is in this game. Everything follows the money people start with. */
export const inGame = ({ rules }: Pick<GameView, 'rules'>, amount: number): number => fair(amount, rules.startMoney);
export const priceOf = (state: Pick<GameView, 'rules'>, placeId: string): number => inGame(state, placeById(placeId).price);
/** Bids and offers of money go up in steps of this. */
export const bidStep = (state: Pick<GameView, 'rules'>): number => inGame(state, BID_STEP);

/** Every upgrade of a place costs the same, whichever level (1 to 3) is being built. */
export const upgradePrice = (state: Pick<GameView, 'rules'>, placeId: string): number => tens(priceOf(state, placeId) * UPGRADE_SHARE);

/** What the bank pays for the next thing sold there: the top upgrade, or the place itself when it has none. */
export function sellValue(state: GameView, placeId: string): number {
  const deed = state.deeds[placeId];
  if (!deed) return 0;
  return (deed.level > 0 ? upgradePrice(state, placeId) : priceOf(state, placeId)) / 2;
}

/** Money plus the full price of every place and upgrade, so buying never makes anyone poorer. */
export function worthOf(state: GameView, playerId: string): number {
  const player = state.players.find(({ id }) => id === playerId);
  if (!player || player.out) return 0;
  return placesOf(state, playerId).reduce((sum, id) => sum + priceOf(state, id) + state.deeds[id].level * upgradePrice(state, id), player.money);
}

export function viewOf(state: GameState): GameView {
  const { rng: _rng, ...view } = state;
  return view;
}

const mayTrade = ({ rules }: GameView, player: Player): boolean => rules.trades && !player.out && (rules.tradeLimit === null || player.trades < rules.tradeLimit);

/** Why this player cannot start a trade or an auction in this turn, or null. Whether it is a good moment is not looked at. */
export function tradeStop(s: GameView, playerId: string): Extract<Why, 'who' | 'off' | 'limit' | 'soon' | 'busy'> | null {
  const player = byId(s, playerId);
  if (!s.rules.trades) return 'off';
  if (!player || player.out) return 'who';
  if (!mayTrade(s, player)) return 'limit';
  if (!othersOf(s, playerId).some((other) => mayTrade(s, other))) return 'who';
  // Selling is the last way out for someone in debt, so they never have to rest.
  if (s.round < (player.tradeFrom ?? 0) && !(s.ask.ask === 'raise' && s.ask.who === playerId)) return 'soon';
  return (s.offers ?? 0) >= MAX_OFFERS ? 'busy' : null;
}

export const nextBid = (s: Pick<GameView, 'rules'>, { best, floor }: Auction): number => (best ? best.amount + bidStep(s) : floor);
/** This player can still make a higher bid. */
export const canBid = (s: GameView, auction: Auction, player: Player): boolean =>
  player.id !== auction.from && !auction.passed.includes(player.id) && mayTrade(s, player) && player.money >= nextBid(s, auction);

const canUpgrade = (s: GameView, player: Player): string[] =>
  s.upgraded ? [] : placesOf(s, player.id).filter((id) => s.deeds[id].level < 3 && player.money >= upgradePrice(s, id) && countIn(s, player.id, placeById(id).city) > 1);

const canQabza = (s: GameView, player: Player): string[] =>
  player.qabzaUsed ? [] : Object.keys(s.deeds).filter((id) => s.deeds[id].owner !== player.id && s.deeds[id].level === 0 && player.money >= priceOf(s, id) * 2);

// ---- Money ----

function bank(g: Play, player: Player, amount: number, why: Extract<GameEvent, { e: 'bank' }>['why']): void {
  if (!amount) return;
  player.money += amount;
  g.events.push({ e: 'bank', who: player.id, amount, why });
}

function pay(g: Play, from: Player, to: Player, amount: number, why: Extract<GameEvent, { e: 'pay' }>['why']): void {
  if (!amount) return;
  from.money -= amount;
  to.money += amount;
  g.events.push({ e: 'pay', from: from.id, to: to.id, amount, why });
}

/** Everyone else pays `player`. Nobody has to sell for this: whoever has less gives what they have. */
function collect(g: Play, player: Player, amount: number, why: 'card' | 'rishta'): void {
  for (const other of othersOf(g.s, player.id)) pay(g, other, player, Math.min(other.money, amount), why);
}

/** Pays a debt, or as much of it as `amount` covers. */
function payUp(g: Play, payer: Player, { to, debt }: Owed, amount: number): void {
  if (!amount) return;
  if (debt?.all) {
    const share = Math.floor(amount / debt.all.length);
    debt.all.forEach((id, i) => pay(g, payer, byId(g.s, id), share + (i < amount % debt.all!.length ? 1 : 0), 'card'));
  } else if (to !== null && debt?.place) {
    const owner = byId(g.s, to);
    payer.money -= amount;
    owner.money += amount;
    // A streak grows with every rent collected and ends when that player pays rent.
    payer.streak = 0;
    owner.streak += 1;
    g.events.push({ e: 'rent', from: payer.id, to, place: debt.place, amount, size: sizeOf(amount, g.s), streak: owner.streak });
  } else if (to !== null) pay(g, payer, byId(g.s, to), amount, 'card');
  else bank(g, payer, -amount, debt?.why === 'fine' ? 'fine' : 'card');
}

/** The last thing a landing can do. Pays at once, or asks the player to sell first. */
function owe(g: Play, payer: Player, owed: number, to: string | null, debt: Debt): void {
  if (owed > payer.money) g.events.push({ e: 'broke', who: payer.id, owed });
  g.s.ask = { ask: 'raise', who: payer.id, owed, to, debt };
  chase(g);
}

/** Settles the open debt when there is enough money, and puts the player out when nothing is left to sell. */
function chase(g: Play): void {
  const { ask } = g.s;
  if (ask.ask !== 'raise') return;
  const payer = byId(g.s, ask.who);
  if (payer.money >= ask.owed) {
    payUp(g, payer, ask, ask.owed);
    wrapUp(g);
  } else if (!placesOf(g.s, payer.id).length) {
    putOut(g, payer);
    nextTurn(g);
  }
}

function putOut(g: Play, player: Player, left = false): void {
  const { s } = g;
  if (s.ask.ask === 'raise' && s.ask.who === player.id) payUp(g, player, s.ask, Math.min(player.money, s.ask.owed));
  for (const id of placesOf(s, player.id)) delete s.deeds[id];
  player.money = 0;
  player.out = true;
  s.gone = [...(s.gone ?? []), player.id];
  g.events.push(left ? { e: 'bankrupt', who: player.id, left } : { e: 'bankrupt', who: player.id });
}

// ---- Turns ----

function startTurn(g: Play): void {
  const player = g.s.players[g.s.turn];
  g.s.upgraded = false;
  g.s.offers = 0;
  g.s.bought = null;
  g.s.ask = { ask: 'roll', who: player.id, choose: player.chooseDie };
  g.events.push({ e: 'turn', who: player.id });
}

/** The end of a turn. It passes on by itself when there is nothing left to do. */
function wrapUp(g: Play): void {
  const { s } = g;
  const player = s.players[s.turn];
  const [upgrades, qabza] = [canUpgrade(s, player), canQabza(s, player)];
  const sell = s.rules.tradeAfterBuy && s.bought && s.deeds[s.bought]?.owner === player.id && !tradeStop(s, player.id) ? s.bought : null;
  if (s.trade || s.auction || upgrades.length || qabza.length || sell) s.ask = { ask: 'end', who: player.id, upgrades, qabza, ...(sell && { sell }) };
  else nextTurn(g);
}

function nextTurn(g: Play): void {
  const { s } = g;
  if (s.left === 0 || living(s).length < 2) return finish(g);
  for (;;) {
    s.turn = (s.turn + 1) % s.players.length;
    if (s.turn === 0) {
      s.round += 1;
      const percent = riseNow(s);
      if (percent > (s.rise ?? 0)) g.events.push({ e: 'mehngai', percent, first: !s.rise });
      s.rise = percent;
    }
    if (s.darkUntil !== null && (s.round > s.darkUntil || (s.round === s.darkUntil && s.turn >= (s.darkTurn ?? 0)))) {
      s.darkUntil = null;
      g.events.push({ e: 'dark', on: false });
    }
    const player = s.players[s.turn];
    if (player.out) continue;
    if (player.noRent && s.round >= player.noRent.until) player.noRent = null;
    if (!player.wait) return startTurn(g);
    player.wait -= 1;
    g.events.push({ e: 'missed', who: player.id });
  }
}

/** Richest first, then the players who went out, last one out first. Equal worth goes to whoever has more cash, then to the earlier turn. */
function finish(g: Play): void {
  const { s } = g;
  const ranking: Rank[] = living(s)
    .sort((a, b) => worthOf(s, b.id) - worthOf(s, a.id) || b.money - a.money)
    .map(({ id }) => ({ id, worth: worthOf(s, id) }));
  for (const id of [...(s.gone ?? [])].reverse()) ranking.push({ id, worth: 0 });
  s.ranking = ranking;
  s.trade = s.auction = null;
  s.ask = { ask: 'over', who: null };
  g.events.push({ e: 'over', ranking });
}

/** Brings the open question up to date after money or places changed hands. */
function refresh(g: Play): void {
  const { ask } = g.s;
  if (ask.ask === 'buy') g.s.ask = { ...ask, canPay: byId(g.s, ask.who).money >= ask.price };
  else if (ask.ask === 'raise') chase(g);
  else if (ask.ask === 'end') wrapUp(g);
}

// ---- Moving and landing ----

/** One effect is used per throw, in this order: choose, one die, half. The others wait for the next throw. */
function throwDice(g: Play, player: Player, chosen?: number): void {
  const skin = g.s.dice[g.s.tiles[player.tile].city];
  let dice: number[];
  let note: Extract<GameEvent, { e: 'dice' }>['note'] = null;
  if (chosen !== undefined) {
    [dice, note] = [[chosen], 'choose'];
    player.chooseDie = false;
  } else if (player.oneDie) {
    [dice, note] = [[die(g.s)], 'oneDie'];
    player.oneDie = false;
  } else {
    dice = [die(g.s), die(g.s)];
    if (player.halfRoll) note = 'halfRoll';
    player.halfRoll = false;
  }
  const sum = dice.reduce((a, b) => a + b, 0);
  const total = note === 'halfRoll' ? Math.ceil(sum / 2) : sum;
  g.events.push({ e: 'dice', who: player.id, dice, total, skin, note });
  drive(g, player, total);
  land(g, player, 0);
}

/** Gates pay only when driving forward. */
function drive(g: Play, player: Player, steps: number): void {
  const from = player.tile;
  player.tile = (from + steps + TILE_COUNT) % TILE_COUNT;
  g.events.push({ e: 'move', who: player.id, from, to: player.tile, steps });
  for (let i = 1; i <= steps; i += 1) {
    const tile = g.s.tiles[(from + i) % TILE_COUNT];
    if (tile.kind !== 'gate') continue;
    const amount = inGame(g.s, GATE_MONEY);
    g.events.push({ e: 'gate', who: player.id, city: tile.city, amount });
    bank(g, player, amount, 'gate');
  }
}

/** Every way through here ends in a question for someone, or in the next turn. */
function land(g: Play, player: Player, hops: number): void {
  const tile = g.s.tiles[player.tile];
  if (hops > MOST_HOPS) return wrapUp(g);
  if (tile.kind === 'place') return visit(g, player, tile.place);
  if (tile.kind === 'special') return special(g, player, tile.special);
  const card = pickOne(g.s, CARDS.filter(({ city }) => city === tile.city));
  g.events.push({ e: 'card', who: player.id, card: card.id });
  obey(g, player, cardById(card.id).effect, hops);
}

function visit(g: Play, player: Player, place: string): void {
  const { s } = g;
  const deed = s.deeds[place];
  const { city } = placeById(place);
  const price = priceOf(s, place);
  if (!deed) {
    s.ask = { ask: 'buy', who: player.id, place, price, canPay: player.money >= price };
    return;
  }
  if (deed.owner === player.id) return wrapUp(g);

  const owner = byId(s, deed.owner);
  const rent = rentFor(s, place);
  // In this order, so that a free-rent or guest card is not wasted while there is no rent anyway.
  const why = s.darkUntil !== null ? 'dark' : owner.noRent?.city === city ? 'bijli' : owner.hostVisitor ? 'visitor' : player.freeRent ? 'free' : null;
  if (!why) return owe(g, player, rent, owner.id, { why: 'rent', place });
  g.events.push({ e: 'noRent', who: player.id, place, why });
  if (why === 'free') player.freeRent = false;
  if (why === 'visitor') {
    owner.hostVisitor = false;
    bank(g, owner, rent * 2, 'visitor');
  }
  wrapUp(g);
}

function special(g: Play, player: Player, id: SpecialId): void {
  const { s } = g;
  g.events.push({ e: 'special', who: player.id, special: id });
  switch (id) {
    case 'chai':
      bank(g, player, inGame(s, CHAI_MONEY), 'chai');
      break;
    case 'naka':
      s.ask = { ask: 'paper', who: player.id };
      return;
    case 'loadshedding':
      if (s.darkUntil === null) g.events.push({ e: 'dark', on: true });
      s.darkUntil = s.round + 1;
      s.darkTurn = s.turn;
      break;
    case 'rishta':
      collect(g, player, inGame(s, RISHTA_MONEY), 'rishta');
      break;
    case 'committee': {
      let pot = 0;
      for (const member of living(s)) {
        const share = Math.min(member.money, inGame(s, COMMITTEE_SHARE));
        bank(g, member, -share, 'committee');
        pot += share;
      }
      const winner = pickOne(s, living(s));
      g.events.push({ e: 'committee', pot, winner: winner.id });
      bank(g, winner, pot, 'committee');
    }
  }
  wrapUp(g);
}

function obey(g: Play, player: Player, effect: Effect, hops: number): void {
  const { s } = g;
  const others = othersOf(s, player.id);
  const hop = (steps: number) => {
    drive(g, player, steps);
    land(g, player, hops + 1);
  };
  const amount = 'amount' in effect ? inGame(s, effect.amount) : 0;
  switch (effect.do) {
    case 'money':
      if (amount < 0) return owe(g, player, -amount, null, { why: 'card' });
      bank(g, player, amount, 'card');
      break;
    case 'step':
      return hop(effect.by);
    case 'nextGate':
      return hop(CITY_TILES - (player.tile % CITY_TILES));
    case 'giveAll':
      return owe(g, player, amount * others.length, null, { why: 'card', all: others.map(({ id }) => id) });
    case 'takeAll':
      collect(g, player, amount, 'card');
      break;
    case 'payPoorest': {
      // The poorest of the others, counting everything they own.
      const poorest = others.reduce((a, b) => (worthOf(s, b.id) < worthOf(s, a.id) ? b : a));
      return owe(g, player, amount, poorest.id, { why: 'card' });
    }
    case 'pickPayer':
      if (others.length > 1) {
        s.ask = { ask: 'pick', who: player.id, amount, from: others.map(({ id }) => id) };
        return;
      }
      pay(g, others[0], player, Math.min(others[0].money, amount), 'pick');
      break;
    case 'perPlace':
      bank(g, player, amount * placesOf(s, player.id).length, 'card');
      break;
    case 'perUpgrade':
      return owe(g, player, -amount * placesOf(s, player.id).reduce((sum, id) => sum + s.deeds[id].level, 0), null, { why: 'card' });
    case 'oneDie':
      player.oneDie = true;
      break;
    case 'halfRoll':
      player.halfRoll = true;
      break;
    case 'chooseDie':
      player.chooseDie = true;
      break;
    case 'freeRent':
      player.freeRent = true;
      break;
    case 'hostVisitor':
      player.hostVisitor = true;
      break;
    case 'noRent':
      // Ends when this player's own turn comes round again.
      player.noRent = { city: effect.city, until: s.round + 1 };
      break;
    case 'swapRandom': {
      const away = others.filter(({ tile }) => tile !== player.tile);
      if (!away.length) break;
      const other = pickOne(s, away);
      [player.tile, other.tile] = [other.tile, player.tile];
      g.events.push({ e: 'fly', who: player.id, to: player.tile }, { e: 'fly', who: other.id, to: other.tile });
      return land(g, player, hops + 1);
    }
    case 'again':
      return s.left === 0 ? finish(g) : startTurn(g);
  }
  wrapUp(g);
}

// ---- Property ----

const cheerFullCity = (g: Play, player: Player, city: CityId): void => {
  if (countIn(g.s, player.id, city) === 4) g.events.push({ e: 'cityFull', who: player.id, city });
};

function duelRoll(g: Play, player: Player): Why | null {
  const { s } = g;
  if (s.ask.ask !== 'duel') return 'step';
  const { who, owner, place } = s.ask;
  if (player.id !== who && player.id !== owner) return 'turn';
  if (s.ask.rolls[player.id] !== null) return 'step';
  const roll = die(s);
  const rolls = { ...s.ask.rolls, [player.id]: roll };
  s.ask = { ...s.ask, rolls };
  g.events.push({ e: 'duelRoll', who: player.id, roll });
  const [mine, theirs] = [rolls[who], rolls[owner]];
  if (mine === null || theirs === null) return null;

  const [challenger, defender] = [byId(s, who), byId(s, owner)];
  const won = mine > theirs;
  g.events.push({ e: 'qabzaEnd', who, owner, place, won, rolls: { [who]: mine, [owner]: theirs } });
  pay(g, challenger, defender, won ? priceOf(g.s, place) * 2 : inGame(g.s, QABZA_LOST), 'qabza');
  if (won) {
    s.deeds[place] = { owner: who, level: 0 };
    cheerFullCity(g, challenger, placeById(place).city);
  }
  wrapUp(g);
  return null;
}

function closeTrade(g: Play, how: Extract<GameEvent, { e: 'offerEnd' }>['how']): void {
  const { s } = g;
  const trade = s.trade!;
  s.trade = null;
  g.events.push({ e: 'offerEnd', trade, how });
  if (how !== 'done') return;
  const [from, to] = [byId(s, trade.from), byId(s, trade.to)];
  from.money += trade.get.money - trade.give.money;
  to.money += trade.give.money - trade.get.money;
  const hand = (places: string[], owner: Player) => places.forEach((id) => (s.deeds[id] = { ...s.deeds[id], owner: owner.id }));
  hand(trade.give.places, to);
  hand(trade.get.places, from);
  from.trades += 1;
  to.trades += 1;
  const cities = (places: string[]) => new Set(places.map((id) => placeById(id).city));
  cities(trade.give.places).forEach((city) => cheerFullCity(g, to, city));
  cities(trade.get.places).forEach((city) => cheerFullCity(g, from, city));
}

const whole = (value: unknown, min: number, max: number): value is number => Number.isInteger(value) && (value as number) >= min && (value as number) <= max;

/** A clean copy of one side of an offer, or the reason it is not possible. */
function checkBasket(s: GameState, raw: unknown, owner: Player): Basket | Why {
  if (typeof raw !== 'object' || raw === null) return 'bad';
  const { money, places } = raw as Partial<Basket>;
  if (!whole(money, 0, Number.MAX_SAFE_INTEGER) || !Array.isArray(places) || places.length > TILE_COUNT) return 'bad';
  if (money > owner.money) return 'money';
  const list = [...places];
  if (list.some((id) => typeof id !== 'string') || new Set(list).size !== list.length) return 'bad';
  return list.every((id) => s.deeds[id]?.owner === owner.id) ? { money, places: list } : 'place';
}

/** At least one side must hold something, so asking for a gift is allowed. */
function offer(g: Play, player: Player, action: Extract<Action, { a: 'offer' }>): Why | null {
  const { s } = g;
  if (!s.rules.trades) return 'off';
  const other = othersOf(s, player.id).find(({ id }) => id === action.to);
  if (!other) return 'who';
  if (!mayTrade(s, other)) return 'limit';
  const give = checkBasket(s, action.give, player);
  if (typeof give === 'string') return give;
  const get = checkBasket(s, action.get, other);
  if (typeof get === 'string') return get;
  if (!give.money && !give.places.length && !get.money && !get.places.length) return 'empty';
  if (s.rules.buyOffers === false && !give.places.length) return 'off';
  // Someone in debt may sell, but not give their last things to a friend.
  if (s.ask.ask === 'raise' && (give.money || !get.money)) return 'step';
  const trade: TradeOffer = { from: player.id, to: other.id, give, get, left: TRADE_MS };
  s.trade = trade;
  started(g, player);
  g.events.push({ e: 'offer', trade });
  return null;
}

function started({ s }: Play, player: Player): void {
  s.offers = (s.offers ?? 0) + 1;
  if (s.rules.tradeRest) player.tradeFrom = s.round + s.rules.tradeRest;
}

/** Offers and auctions, from anyone, between two moves. */
function startTrade(g: Play, player: Player, action: Extract<Action, { a: 'offer' | 'auction' }>): Why | null {
  const { ask } = g.s;
  const stop = tradeStop(g.s, player.id);
  if (stop) return stop;
  if (ask.ask !== 'roll' && ask.ask !== 'end' && !(ask.ask === 'raise' && ask.who === player.id)) return 'step';
  return action.a === 'offer' ? offer(g, player, action) : auction(g, player, action);
}

function auction(g: Play, player: Player, { place, floor }: Extract<Action, { a: 'auction' }>): Why | null {
  const { s } = g;
  if (typeof place !== 'string' || s.deeds[place]?.owner !== player.id) return 'place';
  if (!whole(floor, bidStep(s), Number.MAX_SAFE_INTEGER)) return 'bad';
  const made: Auction = { from: player.id, place, floor, best: null, passed: [], left: AUCTION_MS, most: AUCTION_MOST };
  if (!s.players.some((other) => !other.out && canBid(s, made, other))) return 'money';
  s.auction = made;
  started(g, player);
  g.events.push({ e: 'auction', auction: made });
  return null;
}

function closeAuction(g: Play, how: Extract<GameEvent, { e: 'auctionEnd' }>['how']): void {
  const { s } = g;
  const auction = s.auction!;
  s.auction = null;
  g.events.push({ e: 'auctionEnd', auction, how });
  if (how !== 'sold') return;
  const [seller, winner] = [byId(s, auction.from), byId(s, auction.best!.who)];
  seller.money += auction.best!.amount;
  winner.money -= auction.best!.amount;
  s.deeds[auction.place] = { ...s.deeds[auction.place], owner: winner.id };
  seller.trades += 1;
  winner.trades += 1;
  cheerFullCity(g, winner, placeById(auction.place).city);
}

/** Ends the auction as soon as nobody is left who could bid more. */
function settle(g: Play): void {
  const { auction } = g.s;
  if (!auction || living(g.s).some((player) => player.id !== auction.best?.who && canBid(g.s, auction, player))) return;
  closeAuction(g, auction.best ? 'sold' : 'nobody');
}

function inAuction(g: Play, player: Player, action: Action): Why | null {
  const { s } = g;
  const now = s.auction!;
  if (player.id === now.from) {
    if (action.a === 'sold' && now.best) closeAuction(g, 'sold');
    else if (action.a === 'withdraw' && !now.best) closeAuction(g, 'withdrawn');
    else return 'trade';
  } else if (action.a === 'pass') {
    if (now.best?.who === player.id || now.passed.includes(player.id)) return 'step';
    s.auction = { ...now, passed: [...now.passed, player.id] };
  } else if (action.a === 'bid') {
    if (!mayTrade(s, player)) return 'limit';
    if (now.best?.who === player.id) return 'step';
    if (!whole(action.amount, nextBid(s, now), Number.MAX_SAFE_INTEGER)) return 'bad';
    if (action.amount > player.money) return 'money';
    // Whoever passed may change their mind while it is still open.
    s.auction = { ...now, best: { who: player.id, amount: action.amount }, passed: now.passed.filter((id) => id !== player.id), left: Math.min(now.most, Math.max(now.left, BID_MS)) };
    g.events.push({ e: 'bid', who: player.id, amount: action.amount, auction: s.auction });
  } else return 'trade';
  settle(g);
  if (!s.auction) refresh(g);
  return null;
}

// ---- What the outside may call ----

export function newGame(input: { players: { id: string; name: string; vehicle: VehicleId }[]; rules: Rules; board: string; shape: BoardShape; seed: number; avoidPlaces?: string[] }): { state: GameState; events: GameEvent[] } {
  const luck = { rng: input.seed | 0 };
  const avoid = new Set(input.avoidPlaces);
  const specials = shuffle(luck, SPECIAL_IDS);
  const tiles = shuffle(luck, CITY_IDS).flatMap((city, i): Tile[] => {
    const draw = (tier: Tier, count: number) =>
      shuffle(luck, PLACES.filter((place) => place.city === city && place.tier === tier))
        .sort((a, b) => Number(avoid.has(a.id)) - Number(avoid.has(b.id)))
        .slice(0, count);
    // Prices rise from the Gate onwards.
    const [a, b, c, d] = [...draw('cheap', 1), ...draw('middle', 2), ...draw('premium', 1)].sort((x, y) => x.price - y.price).map(({ id }): Tile => ({ kind: 'place', city, place: id }));
    return [{ kind: 'gate', city }, a, b, { kind: 'special', city, special: specials[i] }, c, d];
  });
  const dice = Object.fromEntries(CITY_IDS.map((city) => [city, pickOne(luck, DICE.filter((skin) => skin.city === city)).id])) as GameState['dice'];
  // The colour stays with the seat, while the turn order is shuffled.
  const players = shuffle(
    luck,
    input.players.map(({ id, name, vehicle }, color): Player => ({
      id, name, vehicle, color,
      money: input.rules.startMoney,
      tile: 0, out: false, wait: 0, qabzaUsed: false, trades: 0, streak: 0,
      oneDie: false, halfRoll: false, chooseDie: false, freeRent: false, hostVisitor: false, noRent: null,
    })),
  );
  const state: GameState = {
    rng: luck.rng,
    board: input.board,
    shape: input.shape,
    tiles,
    dice,
    rules: { ...input.rules },
    players,
    deeds: {},
    turn: 0,
    round: 1,
    upgraded: false,
    ask: { ask: 'over', who: null },
    trade: null,
    auction: null,
    darkUntil: null,
    left: input.rules.minutes === null ? null : input.rules.minutes * 60_000,
    paused: false,
    ranking: null,
  };
  const events: GameEvent[] = [{ e: 'start', order: players.map(({ id }) => id) }];
  startTurn({ s: state, events });
  return { state, events };
}

/** Players and deeds are the only parts changed in place. Everything else is replaced, so it can be shared. */
const open = (state: GameState): Play => ({ s: { ...state, players: state.players.map((player) => ({ ...player })), deeds: { ...state.deeds } }, events: [] });
const close = ({ s, events }: Play): { state: GameState; events: GameEvent[] } => ({ state: s, events });

export function act(state: GameState, who: string, action: Action): { ok: true; state: GameState; events: GameEvent[] } | { ok: false; why: string } {
  if (typeof action !== 'object' || action === null) return { ok: false, why: 'bad' };
  if (state.ranking) return { ok: false, why: 'over' };
  if (state.paused) return { ok: false, why: 'paused' };
  const g = open(state);
  const player = g.s.players.find(({ id }) => id === who);
  const why = !player || player.out ? 'who' : play(g, player, action);
  return why ? { ok: false, why } : { ok: true, ...close(g) };
}

/** `action` comes from a phone, so its type is a promise nobody has kept yet. */
function play(g: Play, player: Player, action: Action): Why | null {
  const { s } = g;
  const { ask, trade } = s;
  if (trade) {
    if (action.a === 'withdraw' && player.id === trade.from) closeTrade(g, 'withdrawn');
    else if (action.a === 'answer' && player.id === trade.to) {
      if (typeof action.yes !== 'boolean') return 'bad';
      closeTrade(g, action.yes ? 'done' : 'refused');
    } else return 'trade';
    refresh(g);
    return null;
  }
  if (s.auction) return inAuction(g, player, action);
  if (action.a === 'offer' || action.a === 'auction') return startTrade(g, player, action);
  if (ask.ask === 'duel') return action.a === 'roll' ? duelRoll(g, player) : 'step';
  if (ask.who !== player.id) return 'turn';

  switch (action.a) {
    case 'roll':
      if (ask.ask !== 'roll' || ask.choose) return 'step';
      throwDice(g, player);
      return null;
    case 'choose':
      if (ask.ask !== 'roll' || !ask.choose) return 'step';
      if (!whole(action.n, 1, 6)) return 'bad';
      throwDice(g, player, action.n);
      return null;
    case 'buy':
      if (ask.ask !== 'buy') return 'step';
      if (player.money < ask.price) return 'money';
      player.money -= ask.price;
      s.deeds[ask.place] = { owner: player.id, level: 0 };
      s.bought = ask.place;
      g.events.push({ e: 'bought', who: player.id, place: ask.place, price: ask.price });
      cheerFullCity(g, player, placeById(ask.place).city);
      wrapUp(g);
      return null;
    case 'skip':
      if (ask.ask !== 'buy') return 'step';
      g.events.push({ e: 'skipped', who: player.id, place: ask.place });
      wrapUp(g);
      return null;
    case 'paper': {
      if (ask.ask !== 'paper') return 'step';
      if (!whole(action.n, 0, 2)) return 'bad';
      // Shuffled only now, so no phone can know the answer beforehand.
      const papers = shuffle(s, ['free', 'fine', 'wait'] as const);
      const result = papers[action.n];
      g.events.push({ e: 'paper', who: player.id, picked: action.n, result, papers });
      if (result === 'wait') player.wait += 1;
      if (result === 'fine') owe(g, player, inGame(g.s, NAKA_FINE), null, { why: 'fine' });
      else wrapUp(g);
      return null;
    }
    case 'pick': {
      if (ask.ask !== 'pick') return 'step';
      if (!ask.from.includes(action.who)) return 'who';
      const payer = byId(s, action.who);
      pay(g, payer, player, Math.min(payer.money, ask.amount), 'pick');
      wrapUp(g);
      return null;
    }
    case 'upgrade': {
      if (ask.ask !== 'end') return 'step';
      if (!ask.upgrades.includes(action.place)) return 'place';
      const price = upgradePrice(g.s, action.place);
      const level = (s.deeds[action.place].level + 1) as 1 | 2 | 3;
      player.money -= price;
      s.deeds[action.place] = { owner: player.id, level };
      s.upgraded = true;
      g.events.push({ e: 'upgrade', who: player.id, place: action.place, level, price });
      wrapUp(g);
      return null;
    }
    case 'qabza': {
      if (ask.ask !== 'end') return 'step';
      if (!ask.qabza.includes(action.place)) return 'place';
      const { owner } = s.deeds[action.place];
      player.qabzaUsed = true;
      s.ask = { ask: 'duel', who: player.id, owner, place: action.place, rolls: { [player.id]: null, [owner]: null } };
      g.events.push({ e: 'qabza', who: player.id, owner, place: action.place });
      return null;
    }
    case 'sell': {
      if (ask.ask !== 'raise') return 'step';
      if (typeof action.place !== 'string' || s.deeds[action.place]?.owner !== player.id) return 'place';
      const { level } = s.deeds[action.place];
      const amount = sellValue(s, action.place);
      player.money += amount;
      if (level > 0) s.deeds[action.place] = { owner: player.id, level: (level - 1) as Deed['level'] };
      else delete s.deeds[action.place];
      // `level` is what was sold: that upgrade, or 0 for the place itself.
      g.events.push({ e: 'sold', who: player.id, place: action.place, level, amount });
      chase(g);
      return null;
    }
    case 'done':
      if (ask.ask !== 'end') return 'step';
      nextTurn(g);
      return null;
    case 'answer':
    case 'withdraw':
    case 'bid':
    case 'pass':
    case 'sold':
      return 'step';
    default:
      return 'bad';
  }
}

/** Moves the clock. It stands still while the game is paused or a trade or auction is open. At zero the turn is played out, and then the game ends. */
export function tick(state: GameState, ms: number): { state: GameState; events: GameEvent[] } {
  if (state.paused || state.ranking || !(ms > 0)) return { state, events: [] };
  if (state.trade) {
    const left = state.trade.left - ms;
    if (left > 0) return { state: { ...state, trade: { ...state.trade, left } }, events: [] };
    const g = open(state);
    closeTrade(g, 'timeout');
    refresh(g);
    return close(g);
  }
  if (state.auction) {
    const [left, most] = [state.auction.left - ms, state.auction.most - ms];
    if (left > 0 && most > 0) return { state: { ...state, auction: { ...state.auction, left, most } }, events: [] };
    const g = open(state);
    closeAuction(g, state.auction.best ? 'sold' : 'nobody');
    refresh(g);
    return close(g);
  }
  const played = (state.played ?? 0) + ms;
  if (!state.left) return { state: { ...state, played }, events: [] };
  const left = Math.max(0, state.left - ms);
  return { state: { ...state, left, played }, events: state.left > FIVE_MINUTES && left <= FIVE_MINUTES ? [{ e: 'fiveLeft' }] : [] };
}

/** A sensible, careful move for whoever is needed but not there. */
export function autoAction(state: GameView): { who: string; action: Action } | null {
  const { ask, trade, auction } = state;
  if (state.paused || ask.who === null) return null;
  if (trade) return { who: trade.to, action: { a: 'answer', yes: false } };
  if (auction) {
    const next = living(state).find((player) => player.id !== auction.best?.who && canBid(state, auction, player));
    return next ? { who: next.id, action: { a: 'pass' } } : { who: auction.from, action: { a: auction.best ? 'sold' : 'withdraw' } };
  }
  const { who } = ask;
  const player = byId(state, who);
  switch (ask.ask) {
    case 'roll': {
      if (!ask.choose) return { who, action: { a: 'roll' } };
      const steps = [1, 2, 3, 4, 5, 6];
      const best = steps.reduce((a, b) => (promise(state, player, b) > promise(state, player, a) ? b : a));
      return { who, action: { a: 'choose', n: best } };
    }
    case 'buy':
      return { who, action: { a: ask.canPay && player.money - ask.price >= player.money / 3 ? 'buy' : 'skip' } };
    case 'paper':
      return { who, action: { a: 'paper', n: 0 } };
    case 'pick':
      return { who, action: { a: 'pick', who: ask.from.reduce((a, b) => (byId(state, b).money > byId(state, a).money ? b : a)) } };
    case 'raise': {
      const [cheapest] = placesOf(state, who).sort((a, b) => sellValue(state, a) - sellValue(state, b));
      return { who, action: { a: 'sell', place: cheapest } };
    }
    case 'end':
      return { who, action: { a: 'done' } };
    case 'duel':
      return { who: ask.rolls[who] === null ? who : ask.owner, action: { a: 'roll' } };
  }
}

/** Roughly what a player gains by driving this many tiles. */
function promise(state: GameView, player: Player, steps: number): number {
  const tile = state.tiles[(player.tile + steps) % TILE_COUNT];
  if (tile.kind === 'gate') return inGame(state, GATE_MONEY);
  if (tile.kind === 'special') return tile.special === 'naka' ? -inGame(state, NAKA_FINE) : inGame(state, CHAI_MONEY);
  const deed = state.deeds[tile.place];
  if (!deed) return player.money >= priceOf(state, tile.place) * 1.5 ? inGame(state, 1000) : 0;
  return deed.owner === player.id ? 0 : -rentFor(state, tile.place);
}

/** Takes a player out of the game. Their places and money go back to the bank, except for what they already owe. */
export function leave(state: GameState, who: string): { state: GameState; events: GameEvent[] } {
  if (state.ranking || !state.players.some(({ id, out }) => id === who && !out)) return { state, events: [] };
  const g = open(state);
  const { s } = g;
  if (s.trade?.from === who) closeTrade(g, 'withdrawn');
  else if (s.trade?.to === who) closeTrade(g, 'refused');
  if (s.auction?.from === who) closeAuction(g, 'withdrawn');
  const { ask } = s;
  putOut(g, byId(s, who), true);
  if (s.auction?.best?.who === who) s.auction = { ...s.auction, best: null, left: Math.max(s.auction.left, BID_MS) };
  settle(g);

  if (living(s).length < 2) finish(g);
  else if (ask.who === who) nextTurn(g);
  else if (ask.ask === 'duel' && ask.owner === who) {
    // The place is free again and nothing was decided, so the challenger keeps the Qabza.
    byId(s, ask.who).qabzaUsed = false;
    wrapUp(g);
  } else if (ask.ask === 'pick') s.ask = { ...ask, from: ask.from.filter((id) => id !== who) };
  else if (ask.ask === 'raise' && ask.to === who) wrapUp(g); // Nobody is left to pay.
  else if (ask.ask === 'raise' && ask.debt?.all?.includes(who)) {
    const all = ask.debt.all.filter((id) => id !== who);
    s.ask = { ...ask, owed: (ask.owed / ask.debt.all.length) * all.length, debt: { ...ask.debt, all } };
    chase(g);
  } else refresh(g);
  return close(g);
}

/** A gift from the bank, for easter eggs. */
export function award(state: GameState, who: string[], amount: number): { state: GameState; events: GameEvent[] } {
  const lucky = state.players.filter(({ id, out }) => !out && who.includes(id));
  if (state.ranking || !lucky.length || !whole(amount, 1, Number.MAX_SAFE_INTEGER)) return { state, events: [] };
  const g = open(state);
  for (const { id } of lucky) bank(g, byId(g.s, id), amount, 'egg');
  refresh(g);
  return close(g);
}
