import { SELL_MS, act, autoAction, award, canBid, leave, newGame, tick, viewOf } from '../engine/game';
import { project } from '../engine/project';
import type { Action, GameEvent, GameState, GameView, Rules } from '../engine/types';
import type { BoardShape } from '../content/boards';
import type { VehicleId } from '../content/vehicles';

/** An absent player gets this long before the game plays for them. */
const WAIT_FOR_ABSENT = 20_000;
/** Once the game has stepped in, it plays the rest of that turn without waiting again. */
const WAIT_AGAIN = 1_000;
/** No single animation may hold the game longer than this, whatever goes wrong on the TV. */
const LONGEST_EVENT = 9_000;

/** Refusals that pass by themselves. */
const LATER = new Set(['step', 'trade', 'paused', 'busy']);

export interface RunnerHooks {
  /** Shows one event on the TV and resolves when it is over. */
  show(event: GameEvent): Promise<void>;
  /** Sent to phones the moment the TV starts showing an event. */
  tellEvent(event: GameEvent): void;
  /** What everyone sees changed. `live` is true when a player may act. */
  changed(view: GameView, live: boolean): void;
  /** One event is over and more follow. Phones work this out themselves. */
  moved(view: GameView): void;
  isHere(playerId: string): boolean;
  /** Left on purpose, so there is no point in waiting. */
  hasLeft?(playerId: string): boolean;
  /** False when every phone is gone. The game then stands still until somebody returns. */
  anyone?(): boolean;
  save(state: GameState): void;
}

/** Runs one game on the TV: takes requests, asks the rules, and paces everything to the animations. */
export class GameRunner {
  state: GameState;
  /** What is on show right now. It lags behind `state` while events play. */
  view: GameView;
  live = false;
  private queue: GameEvent[] = [];
  private busy = false;
  private stopped = false;
  private timer: ReturnType<typeof setInterval>;
  private clock = 0;
  private absentFor = 0;
  private sellFor = 0;
  /** The player and round the game is playing for right now. */
  private standIn = '';
  private hooks: RunnerHooks;
  /** Trades that arrived while something was moving. They start one by one when the game stands still, first come first served. */
  private line = new Map<string, Action>();

  static start(input: { players: { id: string; name: string; vehicle: VehicleId }[]; rules: Rules; board: string; shape: BoardShape; avoidPlaces: string[] }, hooks: RunnerHooks): GameRunner {
    const seed = crypto.getRandomValues(new Uint32Array(1))[0];
    const { state, events } = newGame({ ...input, seed });
    const runner = new GameRunner(state, hooks);
    runner.take(state, events);
    return runner;
  }

  constructor(state: GameState, hooks: RunnerHooks) {
    this.state = state;
    this.view = viewOf(state);
    this.hooks = hooks;
    this.live = !state.paused;
    this.timer = setInterval(() => this.beat(1000), 1000);
  }

  stop(): void {
    this.stopped = true;
    this.queue = [];
    clearInterval(this.timer);
  }

  request(who: string, action: Action): void {
    if (this.stopped) return;
    if (action?.a === 'withdraw' && this.line.delete(who)) return this.publish();
    if (action?.a === 'offer' || action?.a === 'auction') {
      this.line.set(who, action);
      if (!this.nextInLine()) this.publish();
      return;
    }
    if (!this.live) return;
    const result = act(this.state, who, action);
    if (result.ok) this.take(result.state, result.events);
  }

  /** Starts the first waiting trade that is possible now, and forgets those that never will be. */
  private nextInLine(): boolean {
    if (!this.live || this.stopped) return false;
    for (const [who, action] of this.line) {
      const result = act(this.state, who, action);
      if (!result.ok && LATER.has(result.why)) continue;
      this.line.delete(who);
      if (!result.ok) continue;
      this.take(result.state, result.events);
      return true;
    }
    return false;
  }

  setPaused(paused: boolean): void {
    if (this.state.paused === paused || this.state.ranking) return;
    this.state = { ...this.state, paused };
    this.view = { ...this.view, paused };
    if (!this.busy) this.live = !paused;
    this.publish();
  }

  drop(who: string): void {
    const result = leave(this.state, who);
    this.take(result.state, result.events);
  }

  gift(who: string[], amount: number): void {
    const result = award(this.state, who, amount);
    this.take(result.state, result.events);
  }

  publish(): void {
    this.hooks.changed(this.timed(this.view), this.live);
  }

  /** Animations use up time that the rules only hear about later, so it is taken off here. */
  private timed(view: GameView): GameView {
    const left = this.state.left === null ? null : Math.max(0, this.state.left - this.clock);
    return { ...view, left, lined: [...this.line.keys()] };
  }

  private take(state: GameState, events: GameEvent[]): void {
    this.state = state;
    this.absentFor = 0;
    this.sellFor = 0;
    this.hooks.save(state);
    if (!this.busy && events.length === 1 && events[0].e === 'bid') return this.bid(events[0]);
    this.queue.push(...events);
    void this.run();
  }

  /** Bids come fast and from everyone, so nothing waits for the picture of one. */
  private bid(event: GameEvent): void {
    this.hooks.tellEvent(event);
    void this.hooks.show(event).catch((error) => console.error('Showing an event failed', event.e, error));
    this.view = viewOf(this.state);
    this.publish();
  }

  private async run(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    this.live = false;
    this.publish();
    while (this.queue.length && !this.stopped) {
      const event = this.queue.shift()!;
      this.hooks.tellEvent(event);
      let limit: ReturnType<typeof setTimeout> | undefined;
      await Promise.race([
        this.hooks.show(event).catch((error) => console.error('Showing an event failed', event.e, error)),
        new Promise((done) => (limit = setTimeout(done, LONGEST_EVENT))),
      ]);
      clearTimeout(limit);
      this.view = project(this.view, event);
      if (this.queue.length) this.hooks.moved(this.timed(this.view));
    }
    this.busy = false;
    if (this.stopped) return;
    this.view = viewOf(this.state);
    this.live = !this.state.paused;
    if (this.state.ranking) this.line.clear();
    if (!this.nextInLine()) this.publish();
  }

  /** Once a second. The game clock also counts the time animations take. */
  private beat(ms: number): void {
    if (this.stopped || this.state.paused || this.state.ranking || this.hooks.anyone?.() === false) return;
    this.clock += ms;
    if (!this.live) return;
    const result = tick(this.state, this.clock);
    this.clock = 0;
    this.state = result.state;
    if (result.events.length) return this.take(result.state, result.events);
    this.view = viewOf(this.state);
    this.publish();

    if (this.onlySelling() && (this.sellFor += ms) >= SELL_MS) {
      const done = act(this.state, this.state.ask.who!, { a: 'done' });
      if (done.ok) return this.take(done.state, done.events);
    }

    const missing = this.missing();
    this.absentFor = missing ? this.absentFor + ms : 0;
    if (!missing) return;
    const now = `${missing.who} ${this.state.round}`;
    if (this.absentFor < (now === this.standIn || this.hooks.hasLeft?.(missing.who) ? WAIT_AGAIN : WAIT_FOR_ABSENT)) return;
    this.standIn = now;
    const played = act(this.state, missing.who, missing.action);
    if (played.ok) this.take(played.state, played.events);
  }

  /** Selling the new place is the only choice left in this turn. Nobody should have to wait long for that. */
  private onlySelling(): boolean {
    const { ask, trade, auction } = this.state;
    return ask.ask === 'end' && !trade && !auction && !ask.upgrades.length && !ask.qabza.length;
  }

  /** The move to play for someone who is needed but not here. */
  private missing(): { who: string; action: Action } | null {
    const { ask, trade, auction, players } = this.state;
    // Open trades and auctions have their own time limit, so only those who left on purpose are not waited for.
    const gone = (id: string) => this.hooks.hasLeft?.(id) === true;
    if (trade) return gone(trade.to) ? { who: trade.to, action: { a: 'answer', yes: false } } : null;
    if (auction) {
      const who = players.find((player) => !player.out && player.id !== auction.best?.who && gone(player.id) && canBid(this.state, auction, player));
      return who ? { who: who.id, action: { a: 'pass' } } : null;
    }
    if (ask.ask === 'duel') {
      const who = Object.keys(ask.rolls).find((id) => ask.rolls[id] === null && !this.hooks.isHere(id));
      return who ? { who, action: { a: 'roll' } } : null;
    }
    if (ask.who === null || this.hooks.isHere(ask.who)) return null;
    const auto = autoAction(this.state);
    return auto && !this.hooks.isHere(auto.who) ? auto : null;
  }
}
