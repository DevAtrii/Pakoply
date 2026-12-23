import { describe, expect, it } from 'vitest';
import { LINES, plainUrdu } from '../../src/content/lines';
import { CROWN_GRACE_MS, DEFAULT_SETTINGS, MAX_PLAYERS, Room, cleanSettings } from '../../src/net/room';
import { classifyRoute } from '../../src/net/route';

const filled = (count: number): Room => {
  const room = new Room('ABCD');
  for (let i = 0; i < count; i += 1) room.join(`t${i}`, {});
  return room;
};
const adminOf = (room: Room) => room.view().seats.filter((seat) => seat.admin).map((seat) => seat.id);

describe('joining', () => {
  it('makes the first phone the host', () => expect(adminOf(filled(3))).toEqual(['p1']));

  it('gives every phone its own vehicle and name', () => {
    const seats = filled(MAX_PLAYERS).view().seats;
    expect(new Set(seats.map((seat) => seat.vehicle)).size).toBe(MAX_PLAYERS);
    expect(new Set(seats.map((seat) => seat.name)).size).toBe(MAX_PLAYERS);
  });

  it('refuses a ninth player and late strangers', () => {
    expect(filled(MAX_PLAYERS).join('extra', {})).toEqual({ ok: false, why: 'full' });
    const started = filled(2);
    started.phase = 'playing';
    expect(started.join('late', {})).toEqual({ ok: false, why: 'started' });
  });

  it('puts a dropped phone back in the same seat mid-game', () => {
    const room = filled(3);
    room.phase = 'playing';
    room.drop('t1', 0);
    const back = room.join('t1', { name: 'Someone Else' });
    expect(back.ok && back.rejoined && back.seat.id).toBe('p2');
    expect(room.seats).toHaveLength(3);
  });

  it('never sends seat secrets to phones', () => expect(JSON.stringify(filled(3).view())).not.toContain('t1'));
});

describe('crown', () => {
  it('waits, then passes on, then returns to the remembered phone', () => {
    const room = filled(3);
    room.drop('t0', 1000);
    expect(room.tick(1000 + CROWN_GRACE_MS - 1)).toBe(false);
    expect(room.tick(1000 + CROWN_GRACE_MS)).toBe(true);
    expect(adminOf(room)).toEqual(['p2']);
    room.join('t0', {});
    expect(adminOf(room)).toEqual(['p1']);
  });

  it('remembers the same phone for the next game, until forgotten', () => {
    const next = new Room('WXYZ');
    next.rememberedAdmin = 'boss';
    next.join('early', {});
    next.join('boss', {});
    expect(next.isAdmin('boss')).toBe(true);
    expect(next.isAdmin('early')).toBe(false);
  });

  it('survives a screen refresh', () => {
    const room = filled(3);
    const restored = Room.restore(JSON.parse(JSON.stringify(room.snapshot())), 5000);
    expect(restored.tick(5001)).toBe(false);
    restored.join('t0', {});
    expect(restored.isAdmin('t0')).toBe(true);
  });

  it('can remove others but not itself, and removed phones may come back', () => {
    const room = filled(2);
    expect(room.remove('p1')).toBeUndefined();
    expect(room.remove('p2')?.token).toBe('t1');
    expect(room.join('t1', {})).toMatchObject({ ok: true, rejoined: false });
  });

  it('keeps blocked phones out, across a refresh too, until they are unblocked', () => {
    const room = filled(2);
    expect(room.block('p1')).toBeUndefined();
    expect(room.block('p2')?.token).toBe('t1');
    const restored = Room.restore(JSON.parse(JSON.stringify(room.snapshot())), 0);
    expect(restored.join('t1', {})).toEqual({ ok: false, why: 'blocked' });
    expect(JSON.stringify(restored.view())).not.toContain('"t1"');
    restored.unblock(restored.view().blocked[0].id);
    expect(restored.join('t1', {})).toMatchObject({ ok: true });
  });

  it('never lets a stand-in host block the phone that owns this screen', () => {
    const room = filled(2);
    room.drop('t0', 0);
    room.tick(CROWN_GRACE_MS + 1);
    expect(room.isAdmin('t1')).toBe(true);
    expect(room.block('p1')).toBeUndefined();
  });
});

describe('settings', () => {
  it('clamps bad values and keeps the until-bankruptcy option', () => {
    const next = cleanSettings({ minutes: null, tradeLimit: 99, boardScale: 5, startMoney: Number.NaN }, DEFAULT_SETTINGS);
    expect(next).toMatchObject({ minutes: null, tradeLimit: 10, boardScale: 60, startMoney: DEFAULT_SETTINGS.startMoney });
  });

  it('locks the rules during play but not the comfort settings', () => {
    const room = filled(2);
    room.phase = 'playing';
    room.changeSettings({ trades: false, minutes: 10, boardScale: 120 });
    expect(room.settings).toMatchObject({ trades: true, minutes: DEFAULT_SETTINGS.minutes, boardScale: 120 });
  });

  it('needs two players and everyone ready', () => {
    const room = filled(2);
    expect(room.canStart()).toBe(false);
    room.update('t1', { ready: true });
    expect(room.canStart()).toBe(true);
  });
});

describe('network route', () => {
  it.each([
    ['host', 'host', '192.168.1.5', 'lan'],
    ['host', 'prflx', undefined, 'lan'],
    ['prflx', 'prflx', undefined, 'unknown'],
    ['srflx', 'srflx', undefined, 'internet'],
    ['host', 'prflx', '39.40.1.2', 'internet'],
    ['relay', 'host', '10.0.0.2', 'relay'],
    [undefined, undefined, undefined, 'unknown'],
  ])('%s to %s at %s is %s', (local, remote, address, want) => expect(classifyRoute(local, remote, address)).toBe(want));

  it('treats two devices behind the same home connection as local', () => {
    expect(classifyRoute('host', 'host', '2001:db8:1:2::9', '2001:db8:1:2::5')).toBe('lan');
    expect(classifyRoute('host', 'host', '2001:db8:1:3::9', '2001:db8:1:2::5')).toBe('internet');
  });
});

describe('voice lines', () => {
  it('has 72 unique lines with valid settings and a mood tag each', () => {
    expect(LINES).toHaveLength(72);
    expect(new Set(LINES.map((line) => line.id)).size).toBe(72);
    for (const line of LINES) {
      expect(line.say, line.id).toMatch(/^\[/);
      expect(line.stability).toBeGreaterThanOrEqual(0.2);
      expect(line.stability).toBeLessThanOrEqual(0.75);
      expect(line.similarity).toBeGreaterThanOrEqual(0.7);
      expect(plainUrdu(line)).not.toMatch(/[[\]A-Za-z]/);
    }
  });
});
