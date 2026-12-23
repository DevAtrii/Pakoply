import type { Action } from '../../engine/types';

/**
 * A trade this phone asked for, until the TV starts it. The game may be moving, so it can stand in a line for a while.
 * `lost`: the TV let it go, because the place or the money it was about is not there any more.
 */
export type LineNow = 'none' | 'waiting' | 'lost';
export interface TradeLine {
  readonly now: LineNow;
  ask(action: Action): void;
  cancel(): void;
}

/** No word from the TV for this long means the trade will not come. */
const LOST_AFTER = 2500;
const SHOW_LOST = 2600;

/** `lined`: the TV has it in its line. `started`: it is open now, or it just ended. Must be called while a component is being made. */
export function tradeLine(lined: () => boolean, started: () => boolean, send: (action: Action) => void): TradeLine {
  let now = $state<LineNow>('none');
  /** Taken back here, while the TV has not answered yet. */
  let dropped = $state(false);
  // Only a change counts. The game itself is new every second, and would start the timers below again each time.
  const inLine = $derived(lined());
  const running = $derived(started());

  $effect(() => {
    if (!inLine) dropped = false;
    if (dropped) return;
    if (inLine) now = 'waiting';
    else if (running) now = 'none';
    else if (now === 'waiting') {
      const timer = setTimeout(() => (now = 'lost'), LOST_AFTER);
      return () => clearTimeout(timer);
    } else if (now === 'lost') {
      const timer = setTimeout(() => (now = 'none'), SHOW_LOST);
      return () => clearTimeout(timer);
    }
  });

  return {
    get now() {
      return now;
    },
    ask(action) {
      dropped = false;
      now = 'waiting';
      send(action);
    },
    cancel() {
      dropped = lined();
      now = 'none';
      send({ a: 'withdraw' });
    },
  };
}
