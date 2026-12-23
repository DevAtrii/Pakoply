import { BOARDS, boardById, type BoardDef, type BoardShape } from '../../content/boards';
import { CITY_IDS } from '../../content/cities';
import type { CityId } from '../../content/types';

/** `settings.board` is 'random', 'city:<city>' for any board of that city, or the id of one board. */
export type BoardChoice = { kind: 'any' } | { kind: 'city'; city: CityId } | { kind: 'one'; board: BoardDef };

export function readChoice(value: string): BoardChoice {
  const city = value.startsWith('city:') ? CITY_IDS.find((id) => id === value.slice(5)) : undefined;
  if (city) return { kind: 'city', city };
  const board = BOARDS.find(({ id }) => id === value);
  return board ? { kind: 'one', board } : { kind: 'any' };
}
export const cityOf = (value: string): CityId | null => {
  const choice = readChoice(value);
  return choice.kind === 'any' ? null : choice.kind === 'city' ? choice.city : choice.board.city;
};
export const boardsOf = (city: CityId): BoardDef[] => BOARDS.filter((board) => board.city === city);
/** What a surprise may turn into: every board of the city, or one from each city. */
export function mayBe(value: string): BoardDef[] {
  const choice = readChoice(value);
  if (choice.kind === 'one') return [choice.board];
  if (choice.kind === 'city') return boardsOf(choice.city);
  return CITY_IDS.map((city, i) => boardsOf(city)[i % 3]);
}

/** A photo of the finished 3D board, 640 x 360. */
export const boardPic = (id: string, shape: BoardShape): string => `${import.meta.env.BASE_URL}boards/${id}-${shape}.webp`;

const n = (value: number): string => value.toFixed(1);
/** The road seen from above, for a view box of "-22 -13 44 26". Drawn from the same points as the 3D road, without its costly measuring. */
export function outline(id: string, shape: BoardShape): string {
  if (shape === 'rectangle') return 'M-15-9.8H15a3 3 0 0 1 3 3V6.8a3 3 0 0 1-3 3H-15a3 3 0 0 1-3-3V-6.8a3 3 0 0 1 3-3z';
  const points = boardById(id).road;
  const at = (i: number) => points[(i + points.length) % points.length];
  return `M${n(at(0)[0])} ${n(at(0)[2])}${points
    .map((from, i) => {
      const [before, to, after] = [at(i - 1), at(i + 1), at(i + 2)];
      return `C${[0, 2].map((k) => n(from[k] + (to[k] - before[k]) / 6)).join(' ')} ${[0, 2].map((k) => n(to[k] - (after[k] - from[k]) / 6)).join(' ')} ${n(to[0])} ${n(to[2])}`;
    })
    .join('')}z`;
}
