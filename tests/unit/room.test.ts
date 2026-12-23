import { describe, expect, it } from 'vitest';
import { linkTo } from '../../src/net/protocol';
import { LINES, plainUrdu } from '../../src/content/lines';
import { CROWN_GRACE_MS, DEFAULT_SETTINGS, LOBBY_KEEP_MS, MAX_PLAYERS, Room, cleanSettings, mixOf } from '../../src/net/room';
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

  it('refuses a ninth player', () => expect(filled(MAX_PLAYERS).join('extra', {})).toEqual({ ok: false, why: 'full' }));

  it('gives a late phone a seat of its own that never reuses an id from the running game', () => {
    const room = filled(3);
    room.phase = 'playing';
    room.remove('p3');
    const late = room.join('late', {});
    expect(late.ok && late.seat.id).toBe('p4');
    const restored = Room.restore(JSON.parse(JSON.stringify(room.snapshot())), 0);
    const later = restored.join('later', {});
    expect(later.ok && later.seat.id).toBe('p5');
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

describe('leaving', () => {
  it('keeps the seat during a game and passes the crown on at once', () => {
    const room = filled(3);
    room.phase = 'playing';
    expect(room.quit('t0', 0)?.id).toBe('p1');
    expect([room.seats.length, adminOf(room)]).toEqual([3, ['p2']]);
    const back = room.join('t0', {});
    expect(back.ok && [back.rejoined, back.seat.id, back.seat.left]).toEqual([true, 'p1', false]);
    expect(adminOf(room)).toEqual(['p1']);
  });

  it('frees the seat in the lobby, and after the game for whoever stayed away', () => {
    const room = filled(3);
    room.quit('t1', 0);
    expect(room.seats.map(({ id }) => id)).toEqual(['p1', 'p3']);
    room.phase = 'playing';
    room.quit('t0', 0);
    room.phase = 'lobby';
    room.tidy();
    expect([room.seats.map(({ id }) => id), adminOf(room)]).toEqual([['p3'], ['p3']]);
  });

  it('lets another phone take over a seat whose phone is gone, but never the host seat', () => {
    const room = filled(3);
    room.phase = 'playing';
    room.join('new', {});
    expect(room.claim('new', 'p2')).toBeUndefined();
    room.drop('t0', 0);
    expect(room.claim('new', 'p1')).toBeUndefined();
    room.drop('t1', 0);
    expect(room.claim('new', 'p2')).toMatchObject({ id: 'p2', online: true });
    expect([room.seats.length, room.byToken('t1'), room.byToken('new')?.id]).toEqual([3, undefined, 'p2']);
  });
});

describe('phones that are gone', () => {
  it('leave the lobby after a while, and the crown goes to somebody who is here', () => {
    const room = filled(3);
    room.drop('t0', 0);
    room.drop('t1', 0);
    expect(room.tick(LOBBY_KEEP_MS - 1)).toBe(false);
    expect(room.tick(LOBBY_KEEP_MS)).toBe(true);
    expect(room.seats.map((seat) => seat.token)).toEqual(['t2']);
    expect(room.isAdmin('t2')).toBe(true);
    // The phone this screen remembers is the host again as soon as it is back.
    room.join('t0', { name: 'Boss' });
    expect(room.isAdmin('t0')).toBe(true);
  });

  it('do not stay in the lobby of a screen that was opened again', () => {
    const restored = Room.restore(JSON.parse(JSON.stringify(filled(4).snapshot())), 0);
    restored.join('t2', {});
    restored.tick(LOBBY_KEEP_MS);
    expect(restored.seats.map((seat) => seat.token)).toEqual(['t2']);
  });

  it('keep their seat for the whole of a running game', () => {
    const room = filled(3);
    room.phase = 'playing';
    room.drop('t2', 0);
    room.tick(60 * 60_000);
    expect(room.seats).toHaveLength(3);
  });
});

describe('crown', () => {
  it('waits, then passes on, then returns to the remembered phone', () => {
    const room = filled(3);
    room.phase = 'playing';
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
    room.phase = 'playing';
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
    room.changeSettings({ trades: false, minutes: 10, boardScale: 120, roadScale: 90 });
    expect(room.settings).toMatchObject({ trades: true, minutes: DEFAULT_SETTINGS.minutes, boardScale: 120, roadScale: 90 });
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

describe('sound settings', () => {
  it('can all change while a game runs, but the rules cannot', () => {
    const room = new Room('ABCD');
    room.phase = 'playing';
    const sound = { music: false, sfx: false, voices: false, musicVolume: 30, sfxVolume: 55, voiceVolume: 80, voiceSpeed: 150 };
    room.changeSettings({ ...sound, minutes: 10 });
    expect(room.settings).toMatchObject({ ...sound, minutes: DEFAULT_SETTINGS.minutes });
    room.changeSettings({ musicVolume: 900, voiceSpeed: 1 });
    expect(room.settings).toMatchObject({ musicVolume: 100, voiceSpeed: 75 });
    room.changeSettings({ look: 'names' });
    room.changeSettings({ look: 'photo' as never });
    expect(room.settings.look).toBe('names');
    room.changeSettings({ clarity: 'clear' });
    room.changeSettings({ clarity: 'loud' as never });
    expect(room.settings.clarity).toBe('clear');
  });
  it('gives the mixer one level per kind, and 0 for what is off', () => {
    expect(mixOf({ ...DEFAULT_SETTINGS, musicVolume: 40, sfx: false, voiceVolume: 100 })).toEqual({ music: 0.4, sfx: 0, voice: 1 });
  });
});

describe('voice lines', () => {
  it('has 81 unique lines with valid settings and a mood tag each', () => {
    expect(LINES).toHaveLength(81);
    expect(new Set(LINES.map((line) => line.id)).size).toBe(81);
    for (const line of LINES) {
      expect(line.say, line.id).toMatch(/^\[/);
      expect(line.stability).toBeGreaterThanOrEqual(0.2);
      expect(line.stability).toBeLessThanOrEqual(0.75);
      expect(line.similarity).toBeGreaterThanOrEqual(0.7);
      expect(plainUrdu(line)).not.toMatch(/[[\]A-Za-z]/);
    }
  });
});

describe('the join link', () => {
  it('follows the address of the computer during local play, and leaves a real site alone', () => {
    expect(linkTo('HYEF', 'http://localhost:5173/#/screen', '192.168.1.5')).toBe('http://192.168.1.5:5173/#/j/HYEF');
    expect(linkTo('HYEF', 'http://192.168.0.9:5173/#/screen', '192.168.1.5')).toBe('http://192.168.1.5:5173/#/j/HYEF');
    expect(linkTo('HYEF', 'http://localhost:5173/#/screen')).toBe('http://localhost:5173/#/j/HYEF');
    expect(linkTo('HYEF', 'https://devatrii.github.io/Pakoply/#/screen', '192.168.1.5')).toBe('https://devatrii.github.io/Pakoply/#/j/HYEF');
  });
});
