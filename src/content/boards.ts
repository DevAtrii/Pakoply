import { Road, type P3 } from './road';
import type { CityId } from './types';

export interface BoardDef {
  id: string;
  /** Host city. Sets the scenery, light and road shape. All five cities are still on the road. */
  city: CityId;
  name: string;
  road: P3[];
}

const TAU = Math.PI * 2;
const ring = (count: number, spot: (a: number) => P3): P3[] => Array.from({ length: count }, (_, i) => spot((i / count) * TAU));
/** Straight streets with rounded corners. */
const streets = (corners: P3[], round = 1.6): P3[] =>
  corners.flatMap((here, i) => {
    const toward = (there: P3, far: number): P3 => {
      const gap = Math.hypot(there[0] - here[0], there[2] - here[2]);
      return here.map((v, axis) => v + ((there[axis] - v) * far) / gap) as P3;
    };
    const [before, after] = [corners[(i + corners.length - 1) % corners.length], corners[(i + 1) % corners.length]];
    const middle = here.map((v, axis) => (v + after[axis]) / 2) as P3;
    return [toward(before, round), toward(after, round), middle];
  });
/** Two spiral arms, one inside the other. They join in the middle and in a hairpin outside, so the road never crosses itself. */
const spiral = (inner: number, outer: number, turns: number, wide: number, rise: number): P3[] => {
  const spot = (r: number, a: number): P3 => [r * Math.cos(a) * wide, ((outer - r) / (outer - inner)) * rise, r * Math.sin(a)];
  const end = turns * TAU;
  const radius = (a: number) => inner + ((outer - inner) * a) / end;
  const arm = (last: number) => Array.from({ length: Math.round(last * 1.6) + 1 }, (_, i, all = Math.round(last * 1.6)) => (last * i) / all);
  const [r1, r2] = [outer, radius(end - Math.PI)];
  return [
    ...arm(end).map((a) => spot(radius(a), a)),
    spot((r1 * 2 + r2) / 3, end + 0.3),
    spot((r1 + r2 * 2) / 3, end + 0.3),
    ...arm(end - Math.PI).reverse().map((a) => spot(radius(a), a + Math.PI)),
  ];
};

export const BOARDS: BoardDef[] = [
  { id: 'lahore-gali', city: 'lahore', name: 'Androon Gali', road: [[-19, 0, -6], [-15.5, 0, -9.5], [-12, 0, -2], [-7.5, 0, -9.5], [-2, 0, -1.5], [3.5, 0, -9.5], [9, 0, -1.5], [15, 0, -9.5], [19, 0, -3], [16, 0, 7], [9.5, 0, 4], [3.5, 0, 9.5], [-3, 0, 4.5], [-9.5, 0, 9.5], [-17, 0, 6]] },
  { id: 'lahore-nehar', city: 'lahore', name: 'Nehar Kinare', road: ring(28, (a) => [19.5 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.75, 0, 7.4 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.6 + 0.9 * Math.sin(3 * a)]) },
  { id: 'lahore-foodstreet', city: 'lahore', name: 'Food Street Raat', road: ring(24, (a) => [18.5 * Math.cos(a), 1.7 * (1 + Math.sin(a)), 9.5 * Math.sin(2 * a)]) },
  { id: 'karachi-sahil', city: 'karachi', name: 'Sahil', road: [...[-1, -0.6, -0.2, 0.2, 0.6, 1].map((a): P3 => [18.5 * a, 0, -10 + 7.5 * a * a]), [20.5, 0, 3], ...[0.85, 0.5, 0.15, -0.15, -0.5, -0.85].map((a): P3 => [18.5 * a, 0, 2.6 + 7 * a * a]), [-20.5, 0, 3]] },
  { id: 'karachi-adda', city: 'karachi', name: 'Bus Adda', road: ring(30, (a) => [19 * Math.cos(a), 1.9 * (1 + Math.sin(a)), 9.5 * Math.sin(3 * a)]) },
  { id: 'karachi-barish', city: 'karachi', name: 'Barish', road: ring(30, (a) => [(17.4 + 1.7 * Math.cos(5 * a + 1.2)) * Math.cos(a), 0, (9.4 + 1.9 * Math.cos(5 * a + 1.2)) * Math.sin(a)]) },
  { id: 'faisalabad-ghanta', city: 'faisalabad', name: 'Ghanta Ghar', road: ring(48, (a) => [(17.2 + 2 * Math.cos(8 * a + Math.PI)) * Math.cos(a), 0, (9.9 + 1.5 * Math.cos(8 * a + Math.PI)) * Math.sin(a)]) },
  { id: 'faisalabad-mill', city: 'faisalabad', name: 'Mill Shift', road: streets([[-18, 0, -9.5], [-6, 0, -9.5], [-6, 0, -2.5], [4, 0, -2.5], [4, 0, -9.5], [18, 0, -9.5], [18, 0, 2], [10.5, 0, 2], [10.5, 0, 9.5], [-2, 0, 9.5], [-2, 0, 4], [-10.5, 0, 4], [-10.5, 0, 9.5], [-18, 0, 9.5]]) },
  { id: 'faisalabad-kapra', city: 'faisalabad', name: 'Kapra Market', road: spiral(2.6, 11.4, 1, 1.75, 0) },
  { id: 'multan-mitti', city: 'multan', name: 'Neeli Mitti', road: ring(36, (a) => [(17.8 + 0.6 * Math.cos(10 * a + 1)) * Math.cos(a), 0, (10.4 + 0.6 * Math.cos(10 * a + 1)) * Math.sin(a)]) },
  { id: 'multan-bagh', city: 'multan', name: 'Aam ka Bagh', road: ring(30, (a) => [17.5 * Math.cos(a) + 1.2 * Math.cos(3 * a + 0.6), 0, 8.6 * Math.sin(a) + 2.2 * Math.sin(4 * a + 0.5)]) },
  { id: 'multan-qila', city: 'multan', name: 'Qila ki Dhoop', road: spiral(2.6, 11.4, 1, 1.75, 5) },
  { id: 'islamabad-margalla', city: 'islamabad', name: 'Margalla Trail', road: streets([[-17, 0, 9], [15, 0.6, 9], [15, 1.6, 3.6], [-10.5, 2.4, 3.6], [-10.5, 3.4, -1.8], [15, 4.2, -1.8], [15, 5.2, -7.2], [-17, 5.4, -7.2]], 1.9) },
  { id: 'islamabad-sector', city: 'islamabad', name: 'Sector Grid', road: streets([[-18, 0, -9], [-1, 0, -9], [-1, 0, -3], [8, 0, -3], [8, 0, -9], [18, 0, -9], [18, 0, 9], [7, 0, 9], [7, 0, 3.2], [-7, 0, 3.2], [-7, 0, 9], [-18, 0, 9]]) },
  { id: 'islamabad-dam', city: 'islamabad', name: 'Dam Sunset', road: ring(26, (a) => [18.5 * Math.cos(a) + 1.5 * Math.cos(2 * a), 0, 9.8 * Math.sin(a) - 2.4 * Math.cos(2 * a)]) },
];
export const boardById = (id: string): BoardDef => BOARDS.find((board) => board.id === id) ?? BOARDS[0];

/** `winding` is the board's own road. `rectangle` is one simple loop with straight sides, the same on every board. */
export type BoardShape = 'winding' | 'rectangle';

const RECTANGLE: P3[] = (() => {
  const [wide, deep, corner] = [18, 9.8, 3];
  const spots: P3[] = [];
  const line = (from: [number, number], to: [number, number]) => {
    const steps = Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / 2.4);
    for (let i = 0; i < steps; i += 1) spots.push([from[0] + ((to[0] - from[0]) * i) / steps, 0, from[1] + ((to[1] - from[1]) * i) / steps]);
  };
  const turn = (x: number, z: number, start: number) => {
    for (let i = 0; i < 4; i += 1) spots.push([x + corner * Math.cos(start + (i * Math.PI) / 8), 0, z + corner * Math.sin(start + (i * Math.PI) / 8)]);
  };
  const [w, d] = [wide - corner, deep - corner];
  line([-w, -deep], [w, -deep]); turn(w, -d, -Math.PI / 2);
  line([wide, -d], [wide, d]); turn(w, d, 0);
  line([w, deep], [-w, deep]); turn(-w, d, Math.PI / 2);
  line([-wide, d], [-wide, -d]); turn(-w, -d, Math.PI);
  return spots;
})();

const roads = new Map<string, Road>();
/** @param percent How wide the road is, 100 is normal. */
export function roadOf(id: string, shape: BoardShape = 'winding', percent = 100): Road {
  const key = `${shape === 'rectangle' ? shape : id} ${percent}`;
  let road = roads.get(key);
  if (!road) roads.set(key, (road = new Road(shape === 'rectangle' ? RECTANGLE : boardById(id).road, percent / 100)));
  return road;
}
