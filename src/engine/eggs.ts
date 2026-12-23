import { boardById } from '../content/boards';
import { EGGS, TOUCHABLES, type Egg } from '../content/eggs';
import type { CityId } from '../content/types';
import type { GameEvent, GameView } from './types';

/** Notices when somebody has earned a hidden surprise. It decides, and others put on the show. */

/** Taps further apart than this start again from one. */
const TAP_WINDOW = 6_000;
const JOKE_TAPS = 3;
const JOKE_WINDOW = 2_000;
/** One joke has to end before the next may open. */
const JOKE_GAP = 4_500;
/** The same surprise stays rare. */
const REST = 4 * 60_000;
/** Any two surprises keep this distance, so the game never drowns in them. */
const GAP = 25_000;

export interface Found {
  egg: Egg;
  /** Who set it off. null when nobody did. */
  who: string | null;
}

export class EggWatch {
  private host: CityId;
  private taps = new Map<string, number[]>();
  private played = new Map<string, number>();
  private last = -Infinity;
  private joked = -Infinity;
  private landings: CityId[] = [];
  private touched: number;

  constructor(board: string, now: number) {
    this.host = boardById(board).city;
    this.touched = now;
  }

  /** Any sign of life from anyone. */
  awake(now: number): void {
    this.touched = now;
  }

  tap(who: string | null, what: string, now: number): Found | null {
    this.awake(now);
    if (!(TOUCHABLES[this.host] as readonly string[]).includes(what)) return null;
    const recent = [...(this.taps.get(what) ?? []).filter((at) => now - at < TAP_WINDOW), now];
    this.taps.set(what, recent);
    const egg = EGGS.find(({ trigger }) => trigger.on === 'tap' && trigger.what === what && recent.length >= trigger.times);
    const found = this.fire(egg, who, now);
    if (found) this.taps.delete(what);
    return found;
  }

  /** Three quick taps on one place open the joke behind its painting. */
  joke(tile: number, now: number): boolean {
    this.awake(now);
    const recent = [...(this.taps.get(`place${tile}`) ?? []).filter((at) => now - at < JOKE_WINDOW), now];
    this.taps.set(`place${tile}`, recent);
    if (recent.length < JOKE_TAPS || now - this.joked < JOKE_GAP) return false;
    this.taps.delete(`place${tile}`);
    this.joked = now;
    return true;
  }

  /** @param view how things stand after the event */
  event(event: GameEvent, view: GameView, now: number): Found | null {
    this.awake(now);
    if (event.e === 'dice') {
      const at = this.cityAt(view, view.players.find((player) => player.id === event.who)?.tile);
      const ones = event.dice.length === 2 && event.dice.every((die) => die === 1);
      return ones ? this.rule('doubleOne', at, event.who, now) : null;
    }
    if (event.e !== 'move') return null;
    const city = this.cityAt(view, event.to)!;
    const from = this.cityAt(view, event.from);
    this.landings = [...this.landings, city].slice(-3);
    const shared = view.players.some((player) => !player.out && player.id !== event.who && player.tile === event.to);
    const richest = view.players.filter((player) => !player.out).sort((a, b) => b.money - a.money)[0]?.id === event.who;
    return (
      (this.landings.length === 3 && this.landings.every((item) => item === city) && this.rule('threeInCity', city, event.who, now)) ||
      (shared && this.rule('sameTile', city, event.who, now)) ||
      (richest && from !== city && this.rule('richestEnters', city, event.who, now)) ||
      null
    );
  }

  /** Call about once a second while the game waits for somebody. */
  quiet(now: number): Found | null {
    const egg = EGGS.find(({ city, trigger }) => city === this.host && trigger.on === 'quiet' && now - this.touched >= trigger.seconds * 1000);
    const found = this.fire(egg, null, now);
    if (found) this.awake(now);
    return found;
  }

  private rule(rule: string, city: CityId | undefined, who: string, now: number): Found | null {
    return this.fire(EGGS.find((egg) => egg.city === city && egg.trigger.on === 'game' && egg.trigger.rule === rule), who, now);
  }

  private fire(egg: Egg | undefined, who: string | null, now: number): Found | null {
    if (!egg || now - this.last < GAP || now - (this.played.get(egg.id) ?? -Infinity) < REST) return null;
    this.played.set(egg.id, now);
    this.last = now;
    return { egg, who };
  }

  private cityAt(view: GameView, tile: number | undefined): CityId | undefined {
    return tile === undefined ? undefined : view.tiles[tile]?.city;
  }
}
