import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HITS, RUNS } from '../../src/content/motion';
import { VEHICLES } from '../../src/content/vehicles';

describe('vehicle sounds', () => {
  it.each(VEHICLES.map(({ id }) => id))('%s has its own sound files', (id) => {
    expect(RUNS.has(id) || id in HITS).toBe(true);
    if (RUNS.has(id)) expect(existsSync(`public/sfx/vehicles/${id}-loop.mp3`)).toBe(true);
    if (id in HITS) expect(existsSync(`public/sfx/vehicles/${id}-hit.mp3`)).toBe(true);
  });

  it('counts every slap of both shoes', () => {
    const slaps = HITS.chappal!(10) - HITS.chappal!(0);
    expect(slaps).toBe(38);
  });
});
