import type { GameView, Player } from '../../engine/types';
import { CITIES } from '../../content/cities';
import type { CityId } from '../../content/types';
import { marksOf } from './logic';

export type AwardIcon = 'shutter' | 'kite' | 'building' | 'handshake' | 'lock' | 'flame' | 'map' | 'wallet' | 'coins' | 'suitcase' | 'zzz' | 'cup' | 'deed';
export interface Award {
  who: string;
  icon: AwardIcon;
  /** Hinglish and funny. */
  title: string;
  /** Short English reason. */
  why: string;
}

interface Facts {
  player: Player;
  places: number;
  levels: number;
  cities: number;
  full: CityId | null;
}

/** Exactly one award each, worked out from the final state alone, and always true. */
export function awardsOf(game: GameView): Award[] {
  const facts: Facts[] = game.players.map((player) => {
    const marks = marksOf(game.deeds, player.id);
    return {
      player,
      places: marks.reduce((sum, mark) => sum + mark.levels.length, 0),
      levels: marks.reduce((sum, mark) => sum + mark.levels.reduce((a, b) => a + b, 0), 0),
      cities: marks.length,
      full: marks.find((mark) => mark.full)?.city ?? null,
    };
  });
  const given = new Map<string, Award>();
  const give = (fact: Facts | undefined, icon: AwardIcon, title: string, why: string) => {
    if (fact && !given.has(fact.player.id)) given.set(fact.player.id, { who: fact.player.id, icon, title, why });
  };
  const inGame = facts.filter((fact) => !fact.player.out);
  const free = () => inGame.filter((fact) => !given.has(fact.player.id));
  /** The one clear leader of everybody, or nobody. So "most" is always true, even when the leader already has another award. */
  const most = (score: (fact: Facts) => number, least = 1): Facts | undefined => {
    const [first, second] = inGame.map((fact) => ({ fact, score: score(fact) })).sort((a, b) => b.score - a.score);
    return first && first.score >= least && first.score > (second?.score ?? -Infinity) ? first.fact : undefined;
  };
  const some = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

  const broke = facts.filter((fact) => fact.player.out);
  const jobs = ['Bartan Dhone Wala', 'Chai Wala Bhai', 'Udhaar Khan', 'Chowkidar Sahab', 'Rickshaw Trainee', 'Jeb Khaali Khan', 'Mazdoor Number 1'];
  broke.forEach((fact, index) => give(fact, 'shutter', jobs[index % jobs.length], 'Went broke'));

  // First the leaders of the whole table.
  for (const fact of inGame) if (fact.full) give(fact, 'kite', `${CITIES[fact.full].name} ka Badshah`, 'Owns a whole city');
  const builder = most((fact) => fact.levels, 2);
  give(builder, 'building', 'Builder Sahab', `Most floors: ${builder?.levels}`);
  const trader = most((fact) => fact.player.trades);
  give(trader, 'handshake', 'Pakka Saudagar', `Most trades: ${trader?.player.trades}`);
  const hot = most((fact) => fact.player.streak, 2);
  give(hot, 'flame', 'Garam Jeb', `${hot?.player.streak} rents in a row`);
  const owner = most((fact) => fact.places, 2);
  give(owner, 'deed', 'Plot Raja', `Most places: ${owner?.places}`);
  give(most((fact) => fact.player.money), 'coins', 'Kanjoos Makhi-choos', 'Most cash');
  give(most((fact) => -fact.player.money, -Infinity), 'wallet', 'Mahine ka Aakhri Din', 'Least cash');

  // Then something true about each of the others, one title each.
  const rest: [(fact: Facts) => boolean, AwardIcon, string, (fact: Facts) => string][] = [
    [(fact) => fact.places === 0, 'suitcase', 'Sada Kirayedar', () => 'Owns nothing'],
    [(fact) => fact.player.qabzaUsed, 'lock', 'Qabza Group CEO', () => 'Tried a Qabza'],
    [(fact) => fact.player.wait > 0, 'zzz', 'Neend ka Champion', () => 'Still waiting'],
    [(fact) => fact.cities > 2, 'map', 'Ghoomne Aaye Thay', (fact) => `Land in ${fact.cities} cities`],
    [(fact) => fact.levels > 0, 'building', 'Mistri Pasand', (fact) => `${some(fact.levels, 'floor')} built`],
    [(fact) => fact.player.trades > 0, 'handshake', 'Deal Pasand', (fact) => some(fact.player.trades, 'trade')],
    [(fact) => fact.places > 1, 'deed', 'Chota Zamindar', (fact) => some(fact.places, 'place')],
    [(fact) => !fact.player.qabzaUsed && fact.player.trades === 0, 'cup', 'Shareef Aadmi', () => 'No Qabza, no trades'],
  ];
  for (const [fits, icon, title, why] of rest) {
    const fact = free().find(fits);
    if (fact) give(fact, icon, title, why(fact));
  }

  const kind = ['Dil ka Raja', 'Mohalla ka Hero', 'Muft Mashwara', 'Chai pe Charcha', 'Kal Pakka', 'Bas Aa Raha Hoon', 'Tamashai No. 1'];
  free().forEach((fact, index) => give(fact, 'cup', kind[index % kind.length], 'Good company'));
  return game.players.map((player) => given.get(player.id)!);
}
