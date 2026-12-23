// Paints the twelve Karachi places: node tools/art/karachi.mjs [part of a name]
import { C, HAIR, INK, SKIN, Sheet, arch, at, awning, bird, bricks, bulbs, c, catAsleep, crow, dark, dots, e, f1, face, fade, flower, g, hand, head, jaali, jharoka, kite, l, limb, lite, mix, p, person, r, range, rng, save, strip } from './kit-a.mjs';

const wanted = process.argv[2] ?? '';
const paint = (id, draw, joke) => {
  if (!id.includes(wanted)) return;
  save(id, draw(new Sheet(id), false));
  if (joke) save(`${id}-egg`, draw(new Sheet(`${id}-egg`), true));
};

// Sea View is painted by sea-view.mjs.
