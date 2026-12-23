import { FUNNY_NAMES, VEHICLES, isVehicle, type VehicleId } from '../content/vehicles';

/** Seats, crown and settings. No network or browser code, so it can be tested directly. */

export const MAX_PLAYERS = 8;
export const CROWN_GRACE_MS = 30_000;

export type Route = 'lan' | 'internet' | 'relay' | 'unknown';
export type Phase = 'lobby' | 'playing' | 'over';

export interface Settings {
  /** Minutes, or null to play until bankruptcy. */
  minutes: number | null;
  trades: boolean;
  /** Trades each player may complete, or null for no limit. */
  tradeLimit: number | null;
  boardOnPhones: boolean;
  startMoney: number;
  voices: boolean;
  /** 'random' or a board id. */
  board: string;
  boardScale: number;
  textScale: number;
  volume: number;
}

export const DEFAULT_SETTINGS: Settings = {
  minutes: 40,
  trades: true,
  tradeLimit: null,
  boardOnPhones: true,
  startMoney: 25_000,
  voices: true,
  board: 'random',
  boardScale: 100,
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
}

export type SeatView = Omit<Seat, 'token' | 'offlineSince'> & { admin: boolean };

export interface RoomView {
  code: string;
  phase: Phase;
  seats: SeatView[];
  settings: Settings;
  canStart: boolean;
}

export interface RoomSnapshot {
  code: string;
  phase: Phase;
  seats: Seat[];
  adminId: string | null;
  rememberedAdmin: string | null;
  removed: string[];
  settings: Settings;
}

export type JoinResult =
  | { ok: true; seat: Seat; rejoined: boolean }
  | { ok: false; why: 'full' | 'started' | 'removed' };

const between = (value: unknown, min: number, max: number, fallback: number): number =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : fallback;

/** Phones are not trusted: every value is checked and clamped. */
export function cleanSettings(patch: Partial<Settings>, current: Settings): Settings {
  const next = { ...current };
  if ('minutes' in patch) next.minutes = patch.minutes === null ? null : between(patch.minutes, 10, 120, current.minutes ?? 40);
  if (typeof patch.trades === 'boolean') next.trades = patch.trades;
  if ('tradeLimit' in patch) next.tradeLimit = patch.tradeLimit === null ? null : between(patch.tradeLimit, 1, 10, current.tradeLimit ?? 3);
  if (typeof patch.boardOnPhones === 'boolean') next.boardOnPhones = patch.boardOnPhones;
  if (typeof patch.voices === 'boolean') next.voices = patch.voices;
  if (typeof patch.board === 'string') next.board = patch.board.slice(0, 40);
  next.startMoney = between(patch.startMoney, 10_000, 100_000, current.startMoney);
  next.boardScale = between(patch.boardScale, 60, 140, current.boardScale);
  next.textScale = between(patch.textScale, 80, 160, current.textScale);
  next.volume = between(patch.volume, 0, 100, current.volume);
  return next;
}

const cleanName = (raw: unknown): string =>
  typeof raw === 'string' ? raw.replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16) : '';

export class Room {
  code: string;
  phase: Phase = 'lobby';
  seats: Seat[] = [];
  adminId: string | null = null;
  rememberedAdmin: string | null = null;
  settings: Settings = { ...DEFAULT_SETTINGS };
  private removed = new Set<string>();

  constructor(code: string) {
    this.code = code;
  }

  static restore(saved: RoomSnapshot, now: number): Room {
    const room = new Room(saved.code);
    room.phase = saved.phase;
    room.adminId = saved.adminId;
    room.rememberedAdmin = saved.rememberedAdmin;
    room.settings = cleanSettings(saved.settings, DEFAULT_SETTINGS);
    room.removed = new Set(saved.removed);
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
      removed: [...this.removed],
      settings: { ...this.settings },
    };
  }

  view(): RoomView {
    return {
      code: this.code,
      phase: this.phase,
      settings: { ...this.settings },
      canStart: this.canStart(),
      seats: this.seats.map(({ token: _token, offlineSince: _since, ...seat }) => ({ ...seat, admin: seat.id === this.adminId })),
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
    if (this.removed.has(token)) return { ok: false, why: 'removed' };

    const known = this.byToken(token);
    if (known) {
      known.online = true;
      known.offlineSince = null;
      this.reclaimCrown(known);
      return { ok: true, seat: known, rejoined: true };
    }
    if (this.phase !== 'lobby') return { ok: false, why: 'started' };
    if (this.seats.length >= MAX_PLAYERS) return { ok: false, why: 'full' };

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

  /** Passes the crown on when the admin has been gone too long. Returns true if anything changed. */
  tick(now: number): boolean {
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

  remove(id: string): Seat | undefined {
    const seat = this.seats.find((item) => item.id === id);
    if (!seat || id === this.adminId) return undefined;
    this.removed.add(seat.token);
    this.seats = this.seats.filter((item) => item !== seat);
    return seat;
  }

  changeSettings(patch: Partial<Settings>): void {
    const next = cleanSettings(patch, this.settings);
    // Rules are fixed once play starts. Comfort settings can still change.
    this.settings =
      this.phase === 'playing'
        ? { ...this.settings, boardScale: next.boardScale, textScale: next.textScale, volume: next.volume, voices: next.voices }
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
    let n = 1;
    while (this.seats.some((seat) => seat.id === `p${n}`)) n += 1;
    return `p${n}`;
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
