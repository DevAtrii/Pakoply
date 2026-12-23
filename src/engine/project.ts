import type { GameEvent, GameView, Player } from './types';

/**
 * Applies one event to what is on show, so money and vehicles change in step with the animation.
 * The rules stay in `game.ts`. After the last event everyone gets the real state again.
 */
export function project(view: GameView, event: GameEvent): GameView {
  const players = view.players.map((player) => ({ ...player }));
  const deeds = { ...view.deeds };
  const next: GameView = { ...view, players, deeds };
  const change = (id: string | null, patch: (player: Player) => void) => {
    const player = players.find((item) => item.id === id);
    if (player) patch(player);
  };
  const pay = (id: string | null, amount: number) => change(id, (player) => (player.money += amount));

  switch (event.e) {
    case 'mehngai':
      next.rise = event.percent;
      break;
    case 'turn':
      next.turn = Math.max(0, players.findIndex((player) => player.id === event.who));
      break;
    case 'move':
    case 'fly':
      change(event.who, (player) => (player.tile = event.to));
      break;
    case 'bank':
      pay(event.who, event.amount);
      break;
    case 'pay':
      pay(event.from, -event.amount);
      pay(event.to, event.amount);
      break;
    case 'rent':
      pay(event.from, -event.amount);
      pay(event.to, event.amount);
      change(event.from, (player) => (player.streak = 0));
      change(event.to, (player) => (player.streak = event.streak));
      break;
    case 'bought':
      pay(event.who, -event.price);
      deeds[event.place] = { owner: event.who, level: 0 };
      break;
    case 'upgrade':
      pay(event.who, -event.price);
      deeds[event.place] = { owner: event.who, level: event.level };
      break;
    case 'sold':
      pay(event.who, event.amount);
      if (event.level > 0) deeds[event.place] = { owner: event.who, level: (event.level - 1) as 0 | 1 | 2 };
      else delete deeds[event.place];
      break;
    case 'qabzaEnd':
      if (event.won) deeds[event.place] = { owner: event.who, level: 0 };
      break;
    case 'offer':
      next.trade = event.trade;
      break;
    case 'offerEnd': {
      const { from, to, give, get } = event.trade;
      next.trade = null;
      if (event.how !== 'done') break;
      pay(from, get.money - give.money);
      pay(to, give.money - get.money);
      for (const place of give.places) if (deeds[place]) deeds[place] = { ...deeds[place], owner: to };
      for (const place of get.places) if (deeds[place]) deeds[place] = { ...deeds[place], owner: from };
      break;
    }
    case 'auction':
    case 'bid':
      next.auction = event.auction;
      break;
    case 'auctionEnd': {
      const { from, place, best } = event.auction;
      next.auction = null;
      if (event.how !== 'sold' || !best) break;
      pay(from, best.amount);
      pay(best.who, -best.amount);
      if (deeds[place]) deeds[place] = { ...deeds[place], owner: best.who };
      break;
    }
    case 'bankrupt':
      change(event.who, (player) => {
        player.out = true;
        player.money = 0;
      });
      for (const [place, deed] of Object.entries(deeds)) if (deed.owner === event.who) delete deeds[place];
      break;
    case 'over':
      next.ranking = event.ranking;
      break;
  }
  return next;
}
