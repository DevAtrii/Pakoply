import { BRIGHTS, COBALT, CREAM, DARKWOOD, INK, MARIGOLD, PARROT, pick, RANI, SKINS, STEEL, TURQUOISE, VERMILION, WOOD, type Pile, type Tint, type V3 } from './karachi-multan-kit';

/** People, animals, plants and stalls. All stand on y = 0 around `at`, and people face +Z before turning. */

export interface Person {
  shirt?: Tint;
  trouser?: Tint;
  skin?: string;
  hat?: 'hair' | 'cap' | 'pagri' | 'dupatta';
  hatColor?: string;
  pose?: 'stand' | 'wave' | 'cheer' | 'sit' | 'work';
  scale?: number;
  beat?: number;
}
export function person(p: Pile, at: V3, turn: number, look: Person = {}): void {
  const { shirt = VERMILION, trouser = CREAM, skin = SKINS[0], hat = 'hair', hatColor, pose = 'stand', scale = 1.15, beat = at[0] * 3 + at[2] } = look;
  const lively = pose === 'cheer';
  p.at(at, turn, scale, () => {
    const body = () => {
      if (pose === 'sit') {
        p.tube(0.3, 0.36, 0.2, trouser, [0, 0.1, 0.12], undefined, 6);
        p.tube(0.17, 0.27, 0.5, shirt, [0, 0.42, 0], undefined, 6);
      } else {
        p.tube(0.22, 0.17, 0.36, trouser, [0, 0.18, 0], undefined, 6);
        p.tube(0.17, 0.31, 0.62, shirt, [0, 0.62, 0], undefined, 6);
      }
    };
    const top = pose === 'sit' ? 0.66 : 0.93;
    const head = () => {
      p.ball(0.21, skin, [0, top + 0.17, 0]);
      if (!p.low) for (const x of [-0.08, 0.08]) p.bead([0.03, 0.045, 0.03], INK, [x, top + 0.19, 0.195]);
      if (hat === 'pagri') {
        p.tube(0.2, 0.27, 0.16, hatColor ?? MARIGOLD, [0, top + 0.32, 0], undefined, 7);
        p.box([0.06, 0.3, 0.05], hatColor ?? MARIGOLD, [0.12, top + 0.15, -0.2], [0.2, 0, 0.15]);
      } else if (hat === 'cap') p.tube(0.17, 0.215, 0.12, hatColor ?? CREAM, [0, top + 0.31, 0], undefined, 8);
      else if (hat === 'dupatta') {
        p.ball([0.24, 0.25, 0.22], hatColor ?? RANI, [0, top + 0.21, -0.06]);
        p.box([0.34, 0.42, 0.1], hatColor ?? RANI, [0, top - 0.08, -0.18], [-0.15, 0, 0]);
      } else p.ball([0.25, 0.2, 0.24], hatColor ?? INK, [0, top + 0.26, -0.05], 0);
    };
    const arm = (side: number, raise: number) => p.at([0.2 * side, top - 0.09, 0.02], [0, 0, side * raise], 1, () => {
      p.box([0.11, 0.42, 0.11], shirt, [0, -0.2, 0]);
      p.box([0.1, 0.1, 0.1], skin, [0, -0.44, 0]);
    });
    const hop = lively ? 0.22 : 0;
    p.move({ speed: 5, phase: beat, hop }, [0, 0, 0], () => {
      body();
      head();
      if (pose === 'stand' || pose === 'sit') { arm(1, 0.35); arm(-1, 0.35); }
      if (pose === 'wave') arm(-1, 0.35);
    });
    if (pose === 'wave') p.move({ axis: [0, 0, 1], by: 0.45, speed: 5, phase: beat }, [0.2, top - 0.09, 0], () => arm(1, 2.6));
    if (lively) for (const side of [1, -1]) p.move({ axis: [0, 0, 1], by: 0.3, speed: 5, phase: beat, hop }, [0.2 * side, top - 0.09, 0], () => arm(side, 2.6));
    if (pose === 'work') for (const side of [1, -1]) p.move({ axis: [1, 0, 0], by: 0.3, speed: 4, phase: beat + side }, [0.2 * side, top - 0.09, 0], () => p.at([0.18 * side, top - 0.1, 0.02], [-1.1, 0, side * -0.15], 1, () => {
      p.box([0.11, 0.42, 0.11], shirt, [0, -0.2, 0]);
      p.box([0.1, 0.1, 0.1], skin, [0, -0.44, 0]);
    }));
  });
}
/** A different cheerful passer-by for every number. */
export function anyone(p: Pile, at: V3, turn: number, n: number, pose?: Person['pose'], scale = 1.15): void {
  person(p, at, turn, {
    shirt: pick(BRIGHTS, n * 5 + 1), trouser: pick([CREAM, '#ffe1b8', '#d8f3ff'], n), skin: pick(SKINS, n * 3),
    hat: pick(['hair', 'dupatta', 'cap', 'hair', 'pagri'] as const, n), hatColor: n % 5 === 0 || n % 5 === 3 ? INK : pick([RANI, MARIGOLD, CREAM, TURQUOISE, VERMILION], n * 2 + 1),
    pose: pose ?? pick(['wave', 'stand', 'cheer', 'stand', 'work'] as const, n * 3), scale, beat: n * 1.3,
  });
}

/** Four swinging legs under an animal that faces +X. */
function legs(p: Pile, x: number, z: number, tall: number, thick: number, coat: Tint, hoof: Tint, speed: number, by = 0.45): void {
  [[x, z, 0], [x, -z, 3.1], [-x, z, 3.1], [-x, -z, 0]].forEach(([lx, lz, phase]) => p.move({ axis: [0, 0, 1], by: speed ? by : 0, speed, phase }, [lx, tall, lz], () => {
    p.tube(thick, thick * 0.72, tall, coat, [lx, tall / 2, lz], undefined, 5);
    p.tube(thick * 0.95, thick * 1.05, tall * 0.13, hoof, [lx, tall * 0.065, lz], undefined, 5);
  }));
}

/** A dressed-up camel, facing +X, 2.6 tall. `walk` moves its legs. */
export function camel(p: Pile, at: V3, turn: number, scale = 1, walk = 0, cloth: readonly string[] = [RANI, MARIGOLD, TURQUOISE, VERMILION]): void {
  const coat = '#e0a55c';
  p.at(at, turn, scale, () => {
    legs(p, 0.52, 0.22, 1.05, 0.11, coat, '#8b5a2b', walk, 0.4);
    p.ball([0.92, 0.42, 0.42], coat, [0, 1.3, 0]);
    p.stripes(0.16, 0.56, 0.62, [cloth[0], cloth[1], cloth[2], cloth[1]], [-0.05, 1.68, 0], undefined, 8);
    p.tube(0.12, 0.2, 0.2, cloth[3], [-0.05, 2.02, 0], undefined, 6);
    p.ball(0.12, MARIGOLD, [-0.05, 2.18, 0], 0);
    for (const z of [0.46, -0.46]) for (let i = 0; i < 4; i += 1) p.move({ axis: [1, 0, 0], by: 0.3, speed: 4, phase: i }, [-0.42 + i * 0.25, 1.36, z], () => p.bead([0.07, 0.15, 0.07], pick(cloth, i), [-0.42 + i * 0.25, 1.24, z]));
    p.rod([0.72, 1.3, 0], [1.2, 1.55, 0], 0.19, coat, 6);
    p.rod([1.15, 1.45, 0], [1.42, 2.25, 0], 0.15, coat, 6);
    [0.2, 0.45, 0.7].forEach((u, i) => p.ball(0.18, pick(cloth, i + 1), [1.15 + 0.27 * u, 1.45 + 0.8 * u, 0], 0));
    p.ball([0.3, 0.19, 0.17], coat, [1.55, 2.32, 0], 1, [0, 0, -0.15]);
    p.box([0.2, 0.15, 0.2], '#f0c287', [1.82, 2.24, 0]);
    p.box([0.05, 0.05, 0.24], INK, [1.62, 2.4, 0]);
    p.box([0.04, 0.24, 0.25], cloth[0], [1.72, 2.29, 0]);
    p.ball(0.1, cloth[1], [1.46, 2.56, 0], 0);
    p.move({ axis: [1, 0, 0], by: 0.6, speed: 2.6 }, [-0.9, 1.4, 0], () => p.box([0.06, 0.6, 0.06], '#8b5a2b', [-0.95, 1.1, 0]));
  });
}

/** A horse with a feather on its head, facing +X, 2 tall. */
export function horse(p: Pile, at: V3, turn: number, scale = 1, walk = 0, coat = '#fff6ea'): void {
  p.at(at, turn, scale, () => {
    legs(p, 0.5, 0.18, 0.85, 0.09, coat, INK, walk, 0.6);
    p.ball([0.82, 0.34, 0.32], coat, [0, 1.05, 0]);
    p.box([0.62, 0.12, 0.72], VERMILION, [-0.05, 1.32, 0]);
    p.box([0.42, 0.14, 0.5], MARIGOLD, [-0.05, 1.42, 0]);
    for (const z of [0.37, -0.37]) p.box([0.62, 0.34, 0.05], RANI, [-0.05, 1.16, z]);
    p.rod([0.6, 1.1, 0], [1, 1.72, 0], 0.17, coat, 6);
    p.ball([0.32, 0.16, 0.14], coat, [1.16, 1.75, 0], 1, [0, 0, -0.45]);
    p.box([0.1, 0.56, 0.08], DARKWOOD, [0.72, 1.55, 0], [0, 0, -0.55]);
    p.box([0.05, 0.05, 0.22], INK, [1.16, 1.84, 0]);
    p.move({ axis: [0, 0, 1], by: 0.25, speed: 5 }, [1, 1.86, 0], () => p.tube(0.02, 0.09, 0.42, PARROT, [0.97, 2.08, 0], undefined, 5));
    p.move({ axis: [1, 0, 0], by: 0.7, speed: 3 }, [-0.78, 1.15, 0], () => p.box([0.1, 0.66, 0.1], DARKWOOD, [-0.88, 0.86, 0], [0, 0, -0.2]));
  });
}

export function goat(p: Pile, at: V3, turn: number, coat = '#fff3da', spots = DARKWOOD, scale = 1): void {
  p.at(at, turn, scale, () => {
    legs(p, 0.22, 0.1, 0.34, 0.05, coat, INK, 0);
    p.ball([0.4, 0.2, 0.18], coat, [0, 0.46, 0]);
    p.ball([0.16, 0.14, 0.19], spots, [-0.16, 0.5, 0], 0);
    // It keeps nibbling.
    p.move({ axis: [0, 0, 1], by: 0.35, speed: 2.2, phase: at[0] + at[2] }, [0.3, 0.55, 0], () => {
      p.ball([0.2, 0.13, 0.11], coat, [0.48, 0.7, 0], 0);
      p.rod([0.3, 0.5, 0], [0.42, 0.7, 0], 0.09, coat, 5);
      for (const z of [0.06, -0.06]) p.rod([0.42, 0.8, z], [0.3, 1, z * 2], 0.028, DARKWOOD, 3);
      for (const z of [0.15, -0.15]) p.box([0.07, 0.05, 0.17], spots, [0.4, 0.72, z]);
    });
    p.box([0.04, 0.07, 0.03], RANI, [0.36, 0.46, 0]);
  });
}
/** Glides in a circle around `at`. */
export function gull(p: Pile, at: V3, far: number, high: number, phase: number, body: Tint = '#ffffff', wing: Tint = '#e6eef5', speed = 0.5): void {
  p.move({ kind: 'spin', axis: [0, 1, 0], speed, phase, hop: -0.35 }, at, () => p.at([at[0] + far, at[1] + high, at[2]], Math.PI / 2, 1, () => {
    p.ball([0.34, 0.12, 0.12], body, [0, 0, 0], 0);
    p.box([0.14, 0.05, 0.05], MARIGOLD, [0.38, 0, 0]);
    for (const side of [1, -1]) p.at([0, 0.04, 0], [side * -0.35, 0, 0], 1, () => {
      const [a, b, c]: V3[] = [[0.16, 0, 0], [-0.16, 0, 0], [-0.12, 0, side * 0.85]];
      p.face(a, b, c, wing);
      p.face(a, c, b, wing);
    });
  }));
}
export function crab(p: Pile, at: V3, turn: number, tint = VERMILION, scale = 1): void {
  p.at(at, turn, scale, () => p.move({ axis: [0, 0.6, 1], by: 0.16, speed: 7, phase: at[0], hop: 0.06 }, [0, 0, 0], () => {
    p.ball([0.3, 0.17, 0.22], tint, [0, 0.2, 0]);
    for (const side of [1, -1]) {
      for (const z of [-0.12, 0.02]) p.rod([side * 0.2, 0.2, z], [side * 0.46, 0, z * 1.6], 0.03, tint, 3);
      p.rod([side * 0.2, 0.22, 0.12], [side * 0.36, 0.36, 0.26], 0.045, tint, 4);
      p.ball([0.12, 0.1, 0.09], tint, [side * 0.36, 0.42, 0.3], 0);
      p.bead(0.06, CREAM, [side * 0.09, 0.42, 0.14]);
    }
  }));
}

export function palm(p: Pile, at: V3, tall = 3.6, lean = 0.5, turn = 0): void {
  p.at(at, turn, 1, () => {
    const steps = 4;
    const spot = (i: number): V3 => [lean * (i / steps) ** 2, (tall * i) / steps, 0];
    for (let i = 0; i < steps; i += 1) p.rod(spot(i), spot(i + 1), 0.17 - i * 0.02, i % 2 ? '#b9783f' : '#a5662f', 5);
    const [x, y] = spot(steps);
    p.move({ axis: [1, 0, 0.6], by: 0.06, speed: 1.4, phase: at[0] }, [x, y, 0], () => {
      const leaves = p.low ? 6 : 8;
      for (let i = 0; i < leaves; i += 1) p.at([x, y, 0], (i / leaves) * Math.PI * 2 + 0.3, 1, () => {
        const tint = i % 2 ? '#2fbf63' : '#1fa35a';
        const [a, b, c, d, e]: V3[] = [[0, 0.08, 0], [0.75, 0.42, 0.24], [0.75, 0.42, -0.24], [1.65, -0.22, 0], [0.85, 0.52, 0]];
        for (const [u, v, w] of [[a, b, e], [a, e, c], [b, d, e], [e, d, c]]) { p.face(u, v, w, tint); p.face(u, w, v, '#178048'); }
      });
      for (let i = 0; i < 3; i += 1) p.ball(0.15, i ? '#7a4a22' : PARROT, [x + Math.cos(i * 2.1) * 0.18, y - 0.12, Math.sin(i * 2.1) * 0.18], 0);
    });
  });
}
export function bush(p: Pile, at: V3, size: number, green: Tint = '#2fb457', flowers?: Tint): void {
  p.ball([size, size * 0.72, size], green, [at[0], at[1] + size * 0.4, at[2]]);
  p.ball(size * 0.62, green, [at[0] + size * 0.75, at[1] + size * 0.3, at[2] + size * 0.2], 0);
  if (flowers) for (let i = 0; i < 6; i += 1) p.bead(0.09, flowers, [at[0] + Math.cos(i * 1.9) * size * 0.72, at[1] + size * (0.72 + (i % 2) * 0.2), at[2] + Math.sin(i * 1.9) * size * 0.6]);
}
export function tuft(p: Pile, at: V3, size: number, green: Tint): void {
  for (let i = 0; i < 3; i += 1) {
    const a = i * 2.1 + at[0];
    const [dx, dz] = [Math.cos(a) * size, Math.sin(a) * size];
    p.face([at[0] - dz * 0.35, at[1], at[2] + dx * 0.35], [at[0] + dz * 0.35, at[1], at[2] - dx * 0.35], [at[0] + dx, at[1] + size * 1.5, at[2] + dz], green);
    p.face([at[0] + dz * 0.35, at[1], at[2] - dx * 0.35], [at[0] - dz * 0.35, at[1], at[2] + dx * 0.35], [at[0] + dx, at[1] + size * 1.5, at[2] + dz], green);
  }
}

/** A big striped sun umbrella. */
export function parasol(p: Pile, at: V3, tints: readonly Tint[], radius = 1.3, tall = 2, lean = 0): void {
  p.at(at, [0, 0.3, lean], 1, () => {
    p.rod([0, 0, 0], [0, tall, 0], 0.05, CREAM, 5);
    p.stripes(0, radius, radius * 0.42, tints, [0, tall, 0], undefined, 8, true);
    p.stripes(radius, radius * 0.97, 0.16, tints, [0, tall - radius * 0.21 - 0.08, 0], undefined, 8, true);
    p.ball(0.09, MARIGOLD, [0, tall + radius * 0.23, 0], 0);
  });
}
export function deckchair(p: Pile, at: V3, turn: number, tints: readonly [Tint, Tint]): void {
  p.at(at, turn, 1, () => {
    for (const z of [-0.28, 0.28]) { p.rod([-0.55, 0.62, z], [0.6, 0.08, z], 0.035, WOOD, 4); p.rod([-0.4, 0, z], [0.2, 0.5, z], 0.035, WOOD, 4); }
    [0, 1, 2, 3].forEach((i) => p.box([0.3, 0.04, 0.54], tints[i % 2], [-0.42 + i * 0.27, 0.58 - i * 0.125, 0], [0, 0, -0.44]));
  });
}

/** A four-wheeled street cart with a striped roof. `load` draws what it sells, on y = 0.86. */
export function cart(p: Pile, at: V3, turn: number, tints: readonly Tint[], load: () => void, roof = true): void {
  p.at(at, turn, 1, () => {
    p.box([1.7, 0.16, 1], WOOD, [0, 0.76, 0]);
    p.box([1.74, 0.22, 0.06], tints[0], [0, 0.72, 0.52]);
    p.box([1.74, 0.22, 0.06], tints[0], [0, 0.72, -0.52]);
    for (let i = 0; i < 4; i += 1) p.disc(0.09, tints[1], [-0.6 + i * 0.4, 0.72, 0.56], undefined, 6);
    for (const x of [-0.55, 0.55]) for (const z of [-0.44, 0.44]) {
      p.tube(0.3, 0.3, 0.08, INK, [x, 0.3, z], [Math.PI / 2, 0, 0], 10);
      p.tube(0.14, 0.14, 0.11, tints[1], [x, 0.3, z], [Math.PI / 2, 0, 0], 6);
    }
    load();
    if (!roof) return;
    for (const x of [-0.75, 0.75]) p.rod([x, 0.8, -0.42], [x, 2.05, -0.42], 0.04, CREAM, 4);
    for (const x of [-0.75, 0.75]) p.rod([x, 0.8, 0.42], [x, 1.8, 0.42], 0.04, CREAM, 4);
    for (let i = 0; i < 6; i += 1) p.box([0.33, 0.05, 1.3], pick(tints, i), [-0.83 + i * 0.332, 1.95, 0.05], [0.2, 0, 0]);
    for (let i = 0; i < 6; i += 1) p.box([0.3, 0.16, 0.03], pick(tints, i + 1), [-0.83 + i * 0.332, 1.72, 0.7]);
  });
}
/** A pile of round things, bigger at the bottom. */
export function heap(p: Pile, at: V3, radius: number, size: number, tints: readonly Tint[], rows = 3): void {
  for (let row = 0; row < rows; row += 1) {
    const count = Math.max(1, Math.round(((rows - row) * (p.low ? 2.4 : 4.4) * radius) / 0.45 - (row === rows - 1 ? 1 : 0)));
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2 + row;
      const far = count === 1 ? 0 : radius * (1 - row / rows);
      p.ball([size * 1.15, size, size], pick(tints, i + row), [at[0] + Math.cos(a) * far, at[1] + size * (0.7 + row * 1.25), at[2] + Math.sin(a) * far], 0);
    }
  }
}
export function pot(p: Pile, at: V3, size: number, tints: readonly Tint[] = ['#c4632d', '#d9793b', '#d9793b', '#b4551f', '#e08a4a'], sides = 9): void {
  p.lathe([[0.22, 0], [0.5, 0.28], [0.52, 0.5], [0.28, 0.78], [0.2, 0.86], [0.3, 0.98]], tints, at, sides, undefined, size);
}
/** A woven bed. `turn` 0 puts the head at -X. */
export function charpai(p: Pile, at: V3, turn: number, tints: readonly [Tint, Tint] = [MARIGOLD, RANI]): void {
  p.at(at, turn, 1, () => {
    for (const x of [-0.95, 0.95]) for (const z of [-0.45, 0.45]) p.tube(0.07, 0.06, 0.6, VERMILION, [x, 0.3, z], undefined, 6);
    for (const z of [-0.45, 0.45]) p.rod([-0.95, 0.48, z], [0.95, 0.48, z], 0.05, WOOD, 5);
    for (const x of [-0.95, 0.95]) p.rod([x, 0.48, -0.45], [x, 0.48, 0.45], 0.05, WOOD, 5);
    for (let i = 0; i < 6; i += 1) p.box([0.31, 0.04, 0.84], tints[i % 2], [-0.79 + i * 0.316, 0.49, 0]);
  });
}
/** Asleep on a charpai with a belly that goes up and down. */
export function sleeper(p: Pile, at: V3, turn: number, shirt: Tint = COBALT): void {
  p.at(at, turn, 1, () => {
    p.box([0.34, 0.14, 0.5], RANI, [-0.72, 0.58, 0]);
    p.ball(0.2, SKINS[1], [-0.6, 0.78, 0]);
    p.box([0.05, 0.05, 0.3], INK, [-0.46, 0.84, 0]);
    p.tube(0.12, 0.27, 0.14, MARIGOLD, [-0.78, 0.8, 0], [0, 0, 1.2], 7);
    p.box([0.66, 0.24, 0.44], shirt, [-0.05, 0.63, 0]);
    p.move({ speed: 1.4, hop: 0.12 }, [0, 0, 0], () => p.ball([0.3, 0.22, 0.24], shirt, [-0.02, 0.72, 0]));
    for (const z of [0.12, -0.12]) { p.rod([0.25, 0.6, z], [0.92, 0.58, z], 0.09, CREAM, 5); p.box([0.08, 0.2, 0.12], SKINS[1], [0.98, 0.66, z]); }
  });
}

export function balloonSeller(p: Pile, at: V3, turn: number): void {
  person(p, at, turn, { shirt: PARROT, hat: 'cap', hatColor: VERMILION, pose: 'wave' });
  const hand: V3 = [at[0] + 0.35 * Math.cos(turn), 1.35, at[2] - 0.35 * Math.sin(turn)];
  for (let i = 0; i < (p.low ? 5 : 9); i += 1) {
    const a = i * 2.4;
    const [x, y, z] = [hand[0] + Math.cos(a) * (0.18 + i * 0.055), hand[1] + 1.05 + (i % 3) * 0.3, hand[2] + Math.sin(a) * (0.18 + i * 0.055)];
    p.move({ axis: [0.6, 0, 1], by: 0.12, speed: 1.7, phase: i }, hand, () => {
      p.rod(hand, [x, y - 0.2, z], 0.012, CREAM, 3);
      p.ball([0.2, 0.25, 0.2], pick(BRIGHTS, i), [x, y, z]);
    });
  }
}
/** A diamond kite on a string that sways around the child who holds it. */
export function kite(p: Pile, at: V3, high: number, drift: number, tints: readonly [Tint, Tint], phase: number): void {
  const hand: V3 = [at[0] + 0.2, at[1] + 1.2, at[2]];
  const [x, y, z]: V3 = [at[0] + drift, at[1] + high, at[2] - 1.5];
  p.move({ axis: [0.35, 0, 1], by: 0.13, speed: 1.1, phase }, hand, () => {
    p.rod(hand, [x, y, z], 0.014, CREAM, 3);
    p.at([x, y, z], [-0.7, 0, 0.35], 1.15, () => {
      const [top, right, down, left]: V3[] = [[0, 0.8, 0], [0.62, 0.05, 0], [0, -0.75, 0], [-0.62, 0.05, 0]];
      for (const [a, b, c, tint] of [[top, left, right, tints[0]], [down, right, left, tints[1]]] as [V3, V3, V3, Tint][]) { p.face(a, b, c, tint); p.face(a, c, b, tint); }
      p.disc(0.17, CREAM, [0, 0.06, 0.03], undefined, 6);
      for (let i = 0; i < 4; i += 1) p.bead([0.13, 0.08, 0.04], pick(tints, i), [Math.sin(i * 1.4) * 0.16, -0.95 - i * 0.24, 0]);
    });
  });
}

/** A chunky block of flats facing +Z. `lit` paints some windows as if a lamp burns inside. */
export function flats(p: Pile, at: V3, turn: number, size: V3, wall: Tint, trim: Tint, lit = false, seed = 0): void {
  const [w, h, d] = size;
  p.at(at, turn, 1, () => {
    p.box([w, h, d], wall, [0, h / 2, 0]);
    p.box([w + 0.16, 0.2, d + 0.16], trim, [0, h, 0]);
    p.box([w + 0.1, 0.5, 0.1], trim, [0, 0.25, d / 2]);
    const [cols, rows] = [Math.max(2, Math.round(w / 0.95)), Math.max(2, Math.round((h - 0.7) / 0.95))];
    for (let row = 0; row < rows; row += 1) for (let col = 0; col < cols; col += 1) {
      const [x, y] = [(col - (cols - 1) / 2) * (w / cols), 0.95 + row * ((h - 0.75) / rows)];
      const n = row * 7 + col * 3 + seed;
      const pane: Tint = lit ? (n % 3 ? [pick(['#ffd36b', '#ff9ecf', '#8fe9ff'], n), 0.9] : '#3c3a86') : pick(['#3d6fb8', '#4f8fd0', '#2f5c9e'], n);
      p.card([0.42, 0.5], pane, [x, y, d / 2 + 0.02]);
      if (n % 2 === 0) {
        p.box([0.66, 0.1, 0.34], trim, [x, y - 0.3, d / 2 + 0.16]);
        if (!p.low) p.box([0.66, 0.2, 0.05], pick(BRIGHTS, n), [x, y - 0.18, d / 2 + 0.32]);
      } else if (n % 5 === 1) p.box([0.34, 0.22, 0.2], CREAM, [x, y - 0.32, d / 2 + 0.1]);
    }
    p.tube(0.34, 0.34, 0.55, pick([COBALT, PARROT, TURQUOISE], seed), [w * 0.22, h + 0.42, -d * 0.1], undefined, 8);
    if (seed % 2) { p.rod([-w * 0.25, h, 0], [-w * 0.25, h + 0.6, 0], 0.03, STEEL, 3); p.disc(0.34, STEEL, [-w * 0.25, h + 0.65, 0.05], [-0.5, 0.4, 0], 8, true); }
    else for (let i = 0; i < 4; i += 1) p.move({ axis: [1, 0, 0], by: 0.35, speed: 2.2, phase: i + seed }, [-w * 0.32 + i * 0.3, h + 0.62, 0.1], () => p.card([0.22, 0.36], pick(BRIGHTS, i + seed), [-w * 0.32 + i * 0.3, h + 0.42, 0.1], undefined, true));
  });
}
export function cloud(p: Pile, at: V3, size: number, tint: Tint = ['#ffffff', 0.35]): void {
  p.move({ axis: [0, 0, 1], by: 0.02, speed: 0.35, phase: at[0] }, [at[0], at[1] - 40, at[2]], () => {
    p.ball([size, size * 0.62, size * 0.6], tint, at);
    p.ball([size * 0.7, size * 0.48, size * 0.5], tint, [at[0] + size * 0.95, at[1] - size * 0.12, at[2]]);
    p.ball([size * 0.62, size * 0.42, size * 0.5], tint, [at[0] - size * 0.95, at[1] - size * 0.14, at[2] + 0.1]);
  });
}
