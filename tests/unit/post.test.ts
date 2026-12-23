import { describe, expect, it } from 'vitest';
import { packet, takePackets } from '../../src/net/mqtt';
import { sealOf, shut, unseal } from '../../src/net/post';

describe('the small message client', () => {
  it('reads back what it packs, of any size and in any pieces', () => {
    const sizes = [0, 1, 127, 128, 16_383, 16_384, 40_000];
    const sent = sizes.map((size, i) => packet((i % 14) + 1 << 4, new Uint8Array(size).fill(i + 1)));
    const all = new Uint8Array(sent.reduce((sum, bytes) => sum + bytes.length, 0));
    let at = 0;
    for (const bytes of sent) {
      all.set(bytes, at);
      at += bytes.length;
    }
    for (const piece of [7, 1000, 1 << 20]) {
      const got: { type: number; body: Uint8Array }[] = [];
      let rest = new Uint8Array();
      for (let from = 0; from < all.length; from += piece) {
        const next = all.subarray(from, from + piece);
        const joined = new Uint8Array(rest.length + next.length);
        joined.set(rest);
        joined.set(next, rest.length);
        const cut = takePackets(joined);
        got.push(...cut.packets);
        rest = new Uint8Array(cut.rest);
      }
      expect(rest).toHaveLength(0);
      expect(got.map(({ body }) => body.length)).toEqual(sizes);
      expect(got.map(({ type }) => type)).toEqual(sizes.map((_, i) => (i % 14) + 1));
      expect(got.every(({ body }, i) => body.every((byte) => byte === i + 1))).toBe(true);
    }
  });
});

describe('sealed notes', () => {
  const letter = { id: 'x', from: 'tv', note: { k: 'here', s: 'سلام' } };
  it('open only with the same room code', () => {
    const bytes = shut(letter, sealOf('ABCD'));
    expect(unseal(bytes, sealOf('ABCD'))).toEqual(letter);
    expect(unseal(bytes, sealOf('ABCE'))).toBeNull();
    expect(new TextDecoder().decode(bytes)).not.toContain('here');
  });
  it('refuse anything changed, short or huge', () => {
    const bytes = shut(letter, sealOf('ABCD'));
    bytes[30] ^= 1;
    for (const bad of [bytes, new Uint8Array(3), new Uint8Array(300_000)]) expect(unseal(bad, sealOf('ABCD'))).toBeNull();
  });
  it('never use the room code itself as the address', () => expect(sealOf('ABCD').topic).toMatch(/^[0-9a-f]{32}$/));
});
