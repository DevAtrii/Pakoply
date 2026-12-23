import type { BoardShape } from '../content/boards';
import type { Clarity, TileLook } from '../content/art';
import { FUNNY_NAMES, VEHICLES, isVehicle, type VehicleId } from '../content/vehicles';

/** Seats, crown and settings. No network or browser code, so it can be tested directly. */

export const MAX_PLAYERS = 8;
export const CROWN_GRACE_MS = 30_000;
/** How long a phone that is gone keeps its seat in the lobby. It remembers its own name and vehicle, so it loses nothing. */
export const LOBBY_KEEP_MS = 20_000;

export type Route = 'lan' | 'internet' | 'relay' | 'unknown';
export type Phase = 'lobby' | 'playing' | 'over';

export interface Settings {
  /** Minutes, or null to play until bankruptcy. */
  minutes: number | null;
  /** Without a clock: minutes until rents start to rise, or null for never. */
  riseAfter: number | null;
  trades: boolean;
  /** Trades each player may complete, or null for no limit. */
  tradeLimit: number | null;
  /** Ask to sell a place on right after buying it. When off, trades only start from a player's own cards. */
  tradeAfterBuy: boolean;
  /** Players may offer money for a place somebody else owns. */
  buyOffers: boolean;
  /** Rounds to wait after starting a trade before starting the next one, 0 to 3. */
  tradeRest: number;
  boardOnPhones: boolean;
  startMoney: number;
  voices: boolean;
  /** Percent. Faster voices also sound higher, slower ones deeper. */
  voiceSpeed: number;
  /** Background music. Each phone can also turn it off for itself. */
  music: boolean;
  sfx: boolean;
  /** 0 to 100 each, on top of `volume`, which turns everything up or down together. */
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  /** 'random', 'city:lahore' for any board of that city, or a board id. */
  board: string;
  shape: BoardShape;
  /** Paintings or written names on the places. */
  look: TileLook;
  clarity: Clarity;
  boardScale: number;
  /** Percent. Wider roads have bigger names on them. */
  roadScale: number;
  textScale: number;
  volume: number;
}

export const DEFAULT_SETTINGS: Settings = {
  minutes: 40,
  riseAfter: 60,
  trades: true,
  tradeLimit: null,
  tradeAfterBuy: true,
  buyOffers: true,
  tradeRest: 1,
  boardOnPhones: true,
  startMoney: 25_000,
  voices: true,
  voiceSpeed: 100,
  music: true,
  sfx: true,
  musicVolume: 70,
  sfxVolume: 100,
  voiceVolume: 100,
  board: 'random',
  shape: 'winding',
  look: 'art',
  clarity: 'calm',
  boardScale: 100,
  roadScale: 120,
  textScale: 100,
  volume: 80,
};

export interface Seat {
  id: string;
  /** Secret that proves a phone owns this seat. Never sent to other phones. */
  token: string;
  name: string;
  vehicle: VehicleId;
  ready: boolean;
  online: boolean;
  offlineSince: number | null;
  /** Left the running game on purpose. The seat waits for them, and the game plays for them meanwhile. */
  left?: boolean;
}

/** `owner` is the phone this screen remembers as its host. It cannot be blocked. */
export type SeatView = Omit<Seat, 'token' | 'offlineSince'> & { admin: boolean; owner: boolean };

/** A phone that may not come back until the host unblocks it. */
export interface Blocked {
  id: string;
  token: string;
  name: string;
  vehicle: VehicleId;
}

export interface RoomView {
  code: string;
  phase: Phase;
  seats: SeatView[];
  settings: Settings;
  canStart: boolean;
  blocked: Omit<Blocked, 'token'>[];
}

export interface RoomSnapshot {
  code: string;
  phase: Phase;
  seats: Seat[];
  adminId: string | null;
  rememberedAdmin: string | null;
  blocked: Blocked[];
  settings: Settings;
  /** How many seats this room has ever made, so a running game never sees an old seat id again. */
  made?: number;
}

export type JoinResult =
  | { ok: true; seat: Seat; rejoined: boolean }
  | { ok: false; why: 'full' | 'blocked' };

const between = (value: unknown, min: number, max: number, fallback: number): number =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : fallback;

/** Phones are not trusted: every value is checked and clamped. */
export function cleanSettings(patch: Partial<Settings>, current: Settings): Settings {
  const next = { ...current };
  if ('minutes' in patch) next.minutes = patch.minutes === null ? null : between(patch.minutes, 10, 120, current.minutes ?? 40);
  if ('riseAfter' in patch) next.riseAfter = patch.riseAfter === null ? null : between(patch.riseAfter, 5, 240, current.riseAfter ?? 60);
  if (typeof patch.trades === 'boolean') next.trades = patch.trades;
  if ('tradeLimit' in patch) next.tradeLimit = patch.tradeLimit === null ? null : between(patch.tradeLimit, 1, 10, current.tradeLimit ?? 3);
  if (typeof patch.tradeAfterBuy === 'boolean') next.tradeAfterBuy = patch.tradeAfterBuy;
  if (typeof patch.buyOffers === 'boolean') next.buyOffers = patch.buyOffers;
  next.tradeRest = between(patch.tradeRest, 0, 3, current.tradeRest);
  if (typeof patch.boardOnPhones === 'boolean') next.boardOnPhones = patch.boardOnPhones;
  if (typeof patch.voices === 'boolean') next.voices = patch.voices;
  next.voiceSpeed = between(patch.voiceSpeed, 75, 200, current.voiceSpeed);
  if (typeof patch.music === 'boolean') next.music = patch.music;
  if (typeof patch.sfx === 'boolean') next.sfx = patch.sfx;
  for (const key of ['musicVolume', 'sfxVolume', 'voiceVolume'] as const) next[key] = between(patch[key], 0, 100, current[key]);
  if (patch.shape === 'winding' || patch.shape === 'rectangle') next.shape = patch.shape;
  if (patch.look === 'art' || patch.look === 'names') next.look = patch.look;
  if (patch.clarity === 'bright' || patch.clarity === 'calm' || patch.clarity === 'clear') next.clarity = patch.clarity;
  if (typeof patch.board === 'string') next.board = patch.board.slice(0, 40);
  next.startMoney = between(patch.startMoney, 10_000, 100_000, current.startMoney);
  next.boardScale = between(patch.boardScale, 60, 140, current.boardScale);
  next.roadScale = between(patch.roadScale, 80, 130, current.roadScale);
  next.textScale = between(patch.textScale, 80, 160, current.textScale);
  next.volume = between(patch.volume, 0, 100, current.volume);
  return next;
}

/** What the mixer needs to know, 0 to 1. A sound that is switched off is simply at 0. */
export const mixOf = (settings: Settings): { music: number; sfx: number; voice: number } => ({
  music: settings.music ? settings.musicVolume / 100 : 0,
  sfx: settings.sfx ? settings.sfxVolume / 100 : 0,
  voice: settings.voices ? settings.voiceVolume / 100 : 0,
});

const cleanName = (raw: unknown): string =>
  typeof raw === 'string' ? raw.replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16) : '';

export class Room {
  code: string;
  phase: Phase = 'lobby';
  seats: Seat[] = [];
  adminId: string | null = null;
  rememberedAdmin: string | null = null;
  settings: Settings = { ...DEFAULT_SETTINGS };
  blocked: Blocked[] = [];
  private made = 0;

  constructor(code: string) {
    this.code = code;
  }

  static restore(saved: RoomSnapshot, now: number): Room {
    const room = new Room(saved.code);
    room.phase = saved.phase;
    room.adminId = saved.adminId;
    room.rememberedAdmin = saved.rememberedAdmin;
    room.settings = cleanSettings(saved.settings, DEFAULT_SETTINGS);
    room.blocked = saved.blocked ?? [];
    room.made = saved.made ?? saved.seats.length;
    // Every phone has to reconnect after a screen refresh, so give them all a fresh grace period.
    room.seats = saved.seats.map((seat) => ({ ...seat, online: false, offlineSince: now }));
    return room;
  }

  snapshot(): RoomSnapshot {
    return {
      code: this.code,
      phase: this.phase,
      seats: this.seats.map((seat) => ({ ...seat })),
      adminId: this.adminId,
      rememberedAdmin: this.rememberedAdmin,
      blocked: this.blocked.map((item) => ({ ...item })),
      settings: { ...this.settings },
      made: this.made,
    };
  }

  view(): RoomView {
    return {
      code: this.code,
      phase: this.phase,
      settings: { ...this.settings },
      canStart: this.canStart(),
      seats: this.seats.map(({ token: _token, offlineSince: _since, ...seat }) => ({
        ...seat,
        admin: seat.id === this.adminId,
        owner: _token === this.rememberedAdmin,
      })),
      blocked: this.blocked.map(({ token: _token, ...item }) => item),
    };
  }

  byToken(token: string): Seat | undefined {
    return this.seats.find((seat) => seat.token === token);
  }

  isAdmin(token: string): boolean {
    const seat = this.byToken(token);
    return seat !== undefined && seat.id === this.adminId;
  }

  join(token: string, wants: { name?: unknown; vehicle?: unknown }): JoinResult {
    if (this.blocked.some((item) => item.token === token)) return { ok: false, why: 'blocked' };

    const known = this.byToken(token);
    if (known) {
      known.online = true;
      known.offlineSince = null;
      known.left = false;
      this.reclaimCrown(known);
      return { ok: true, seat: known, rejoined: true };
    }
    // During a game a new phone gets a seat too. It waits for the next game, or takes over a seat somebody left.
    const spare = this.phase === 'playing' && this.seats.some((item) => !item.online);
    if (this.seats.length >= MAX_PLAYERS && !spare) return { ok: false, why: 'full' };

    const seat: Seat = {
      id: this.freeId(),
      token,
      name: cleanName(wants.name) || this.freeName(),
      vehicle: this.freeVehicle(isVehicle(wants.vehicle) ? wants.vehicle : undefined),
      ready: false,
      online: true,
      offlineSince: null,
    };
    this.seats.push(seat);
    if (this.adminId === null) this.crown(seat);
    this.reclaimCrown(seat);
    return { ok: true, seat, rejoined: false };
  }

  drop(token: string, now: number): void {
    const seat = this.byToken(token);
    if (!seat || !seat.online) return;
    seat.online = false;
    seat.offlineSince = now;
  }

  /** Leaving on purpose. In the lobby the seat is free at once. In a game it stays theirs, and only the crown moves on. */
  quit(token: string, now: number): Seat | undefined {
    const seat = this.byToken(token);
    if (!seat) return undefined;
    this.drop(token, now);
    if (this.phase === 'playing') seat.left = true;
    else this.seats = this.seats.filter((item) => item !== seat);
    if (seat.id === this.adminId) this.adminId = this.seats.find((item) => item.online)?.id ?? (this.phase === 'playing' ? seat.id : null);
    return seat;
  }

  /** A phone without a place in the game takes over a seat whose phone is gone. The host's seat cannot be taken. */
  claim(token: string, id: string): Seat | undefined {
    const [mine, seat] = [this.byToken(token), this.seats.find((item) => item.id === id)];
    if (this.phase !== 'playing' || !mine || !seat || seat === mine || seat.online || seat.id === this.adminId) return undefined;
    this.seats = this.seats.filter((item) => item !== mine);
    Object.assign(seat, { token, online: true, offlineSince: null, left: false });
    if (mine.id === this.adminId) this.adminId = seat.id;
    return seat;
  }

  /** Back to the lobby: whoever left does not hold a place there. */
  tidy(): void {
    this.seats = this.seats.filter((seat) => !seat.left);
    if (!this.seats.some((seat) => seat.id === this.adminId)) this.adminId = this.seats.find((seat) => seat.online)?.id ?? null;
  }

  /** Clears the lobby of phones that are gone, and passes the crown on when the admin has been gone too long. Returns true if anything changed. */
  tick(now: number): boolean {
    if (this.phase === 'lobby') {
      const kept = this.seats.filter((seat) => seat.online || now - (seat.offlineSince ?? now) < LOBBY_KEEP_MS);
      if (kept.length < this.seats.length) {
        this.seats = kept;
        this.tidy();
        return true;
      }
    }
    const admin = this.seats.find((seat) => seat.id === this.adminId);
    const adminHere = admin && (admin.online || now - (admin.offlineSince ?? now) < CROWN_GRACE_MS);
    if (adminHere) return false;
    const heir = this.seats.find((seat) => seat.online);
    if (!heir || heir.id === this.adminId) return false;
    // The remembered phone keeps its claim, so this only lasts for the current game.
    this.adminId = heir.id;
    return true;
  }

  update(token: string, patch: { name?: unknown; vehicle?: unknown; ready?: unknown }): void {
    const seat = this.byToken(token);
    if (!seat || this.phase !== 'lobby') return;
    if (patch.name !== undefined) seat.name = cleanName(patch.name) || seat.name;
    if (isVehicle(patch.vehicle) && !this.seats.some((other) => other !== seat && other.vehicle === patch.vehicle)) {
      seat.vehicle = patch.vehicle;
    }
    if (typeof patch.ready === 'boolean') seat.ready = patch.ready;
  }

  /** Frees the seat. That phone may join again. */
  remove(id: string): Seat | undefined {
    const seat = this.seats.find((item) => item.id === id);
    if (!seat || id === this.adminId) return undefined;
    this.seats = this.seats.filter((item) => item !== seat);
    return seat;
  }

  /** Frees the seat and keeps that phone out, even in later games, until it is unblocked. */
  block(id: string): Seat | undefined {
    if (this.seats.find((item) => item.id === id)?.token === this.rememberedAdmin) return undefined;
    const seat = this.remove(id);
    if (!seat) return undefined;
    let n = 1;
    while (this.blocked.some((item) => item.id === `b${n}`)) n += 1;
    this.blocked.push({ id: `b${n}`, token: seat.token, name: seat.name, vehicle: seat.vehicle });
    return seat;
  }

  unblock(id: string): void {
    this.blocked = this.blocked.filter((item) => item.id !== id);
  }

  changeSettings(patch: Partial<Settings>): void {
    const next = cleanSettings(patch, this.settings);
    // Rules are fixed once play starts. Comfort settings can still change.
    this.settings =
      this.phase === 'playing'
        ? { ...this.settings, look: next.look, clarity: next.clarity, boardScale: next.boardScale, roadScale: next.roadScale, textScale: next.textScale, volume: next.volume, voices: next.voices, voiceSpeed: next.voiceSpeed, music: next.music, sfx: next.sfx, musicVolume: next.musicVolume, sfxVolume: next.sfxVolume, voiceVolume: next.voiceVolume }
        : next;
  }

  forgetAdmin(): void {
    this.rememberedAdmin = null;
  }

  canStart(): boolean {
    const here = this.seats.filter((seat) => seat.online);
    return this.phase === 'lobby' && here.length >= 2 && here.every((seat) => seat.ready || seat.id === this.adminId);
  }

  private crown(seat: Seat): void {
    this.adminId = seat.id;
    this.rememberedAdmin ??= seat.token;
  }

  private reclaimCrown(seat: Seat): void {
    if (this.rememberedAdmin === seat.token) this.adminId = seat.id;
  }

  private freeId(): string {
    // Numbers start again only in an empty lobby.
    this.made = this.seats.length || this.phase !== 'lobby' ? this.made + 1 : 1;
    return `p${this.made}`;
  }

  private freeName(): string {
    return FUNNY_NAMES.find((name) => !this.seats.some((seat) => seat.name === name)) ?? `Player ${this.seats.length + 1}`;
  }

  private freeVehicle(wanted?: VehicleId): VehicleId {
    const taken = new Set(this.seats.map((seat) => seat.vehicle));
    if (wanted && !taken.has(wanted)) return wanted;
    return VEHICLES.find((vehicle) => !taken.has(vehicle.id))!.id;
  }
}
