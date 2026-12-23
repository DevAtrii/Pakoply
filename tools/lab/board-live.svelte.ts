import type { GameEvent, GameView } from '../../src/engine/types';

/** What a phone would get over the network, for the board lab. Its getters keep a mounted component up to date. */
export class Live {
  private view = $state.raw<GameView | null>(null);
  private news = $state.raw<GameEvent | null>(null);
  constructor(game: GameView) {
    this.view = game;
  }
  get game(): GameView { return this.view!; }
  set game(view: GameView) { this.view = view; }
  get event(): GameEvent | null { return this.news; }
  set event(event: GameEvent | null) { this.news = event; }
}
