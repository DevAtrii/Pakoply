import * as THREE from 'three';
import { play as sound } from '../../audio/mixer';
import type { Clarity, TileLook } from '../../content/art';
import { roadOf } from '../../content/boards';
import { CITIES } from '../../content/cities';
import { TILE_COUNT, isPlaceTile, type P3 } from '../../content/road';
import { priceOf } from '../../engine/game';
import type { GameEvent, GameView } from '../../engine/types';
import type { PadKey } from '../../net/protocol';
import type { Look, Model, Scenery } from '../contract';
import { SCENERY } from '../scenery';
import { calm } from './calm';
import { Bulbs } from './bulbs';
import { Car, between, driven, posed, type Pose } from './cars';
import { Deeds, clothOf, type Owner } from './deeds';
import { listen } from './hands';
import { Moves, clamp, mix, outBack, smooth } from './moves';
import { makeDice, makeGate, makeSpecial } from './parts';
import { Pace } from './quality';
import { Rig, type Insets } from './rig';
import { makeRoadway } from './roadway';
import { TILE_TOP, Track, inside, parking } from './shape';
import { Sparks } from './sparks';
import { Tiles } from './tiles';

export interface BoardOptions {
  /** Simple models and no shadows, for phones and weak TVs. */
  low?: boolean;
  /** A scenery part from TOUCHABLES was tapped, or a place tile, as 'place:12' for tile 12. */
  touch?: (name: string) => void;
  /** A tile was tapped. */
  tile?: (index: number) => void;
  /** No engines or effects, for a phone lying next to the TV. */
  silent?: boolean;
  /** Where the board was pushed to, the camera stays. Without it the whole board comes back after a while. */
  keep?: boolean;
  /** The board was pushed away from its normal view, or came back to it. Only with `keep`. */
  moved?: (away: boolean) => void;
  /** Keep the first quality level. For test pictures. */
  steady?: boolean;
}
type Shot =
  | { kind: 'home' | 'all' | 'free' }
  | { kind: 'chase'; car: Car }
  | { kind: 'watch'; at: () => THREE.Vector3; across: number; pitch?: number };
type Of<E extends GameEvent['e']> = Extract<GameEvent, { e: E }>;

/** Everything that belongs to one board. Rebuilt when the board or the quality changes. */
interface Set3D {
  key: string;
  low: boolean;
  track: Track;
  look: Look;
  scenery: Scenery;
  quieten: (level: Clarity) => void;
  road: THREE.Mesh;
  tiles: Tiles;
  deeds: Deeds;
  bulbs: Bulbs;
  gates: Map<number, Model>;
  specials: Map<number, Model & { size: number }>;
}

/** Two games on one board can still have different places. */
const keyOf = (view: GameView): string => [view.board, view.shape, view.rules.startMoney, ...view.tiles.map((tile) => (tile.kind === 'place' ? tile.place : tile.city + tile.kind))].join();

const NIGHT = { sky: new THREE.Color('#0a1024'), sun: new THREE.Color('#8fa8ff') };
const CHASE = 15;

/** How dark the board gets behind the dice. */
const DIM = 0.78;

export class BoardView {
  private canvas: HTMLCanvasElement;
  private options: BoardOptions;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private sun = new THREE.DirectionalLight();
  private air = new THREE.HemisphereLight();
  private rig = new Rig();
  private moves = new Moves();
  private sparks: Sparks;
  private pace: Pace;
  private tileLook: TileLook = 'art';
  private clarity: Clarity = 'calm';
  private set: Set3D | null = null;
  private view: GameView | null = null;
  private cars = new Map<string, Car>();
  private owners = new Map<string, Owner>();
  private cloths: THREE.MeshStandardMaterial[] = [];
  private marker = new THREE.Group();
  private markerPaint = new THREE.MeshStandardMaterial({ flatShading: true, emissiveIntensity: 0.55, roughness: 0.4 });
  private markerDrop = 0;
  private turnOf: string | null = null;
  private beam = new THREE.MeshBasicMaterial({ color: '#ffe9ad', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, side: THREE.DoubleSide, fog: false });
  private dice: ReturnType<typeof makeDice> | null = null;
  /** Darkens the board a little behind the dice, so the pips stand out on every scenery. */
  private hush = new THREE.Mesh(new THREE.PlaneGeometry(26, 21).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#120a24', transparent: true, depthWrite: false, opacity: 0 }));
  private diceScene = new THREE.Scene();
  private diceEye = new THREE.PerspectiveCamera(30, 1, 0.5, 80);
  private diceShown = false;
  private shot: Shot = { kind: 'home' };
  private homeAt = Infinity;
  private freeUntil = 0;
  private time = { value: 0 };
  private last = 0;
  private road = 100;
  private dim = 0;
  private dark = false;
  private size = { w: 0, h: 0 };
  private insets: Insets = { top: 0, right: 0, bottom: 0, left: 0 };
  private calm: boolean;
  private lost = false;
  private gone = false;
  private bounces = new Map<THREE.Object3D, { size: THREE.Vector3; age: number }>();
  private unlisten: () => void;
  /** For test pages. */
  stats = { calls: 0, triangles: 0, level: 0 };

  constructor(canvas: HTMLCanvasElement, options: BoardOptions = {}) {
    this.canvas = canvas;
    this.options = options;
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.rig.calm = this.calm;
    this.pace = new Pace(options.low ? 3 : 0);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.autoClear = false;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.sparks = new Sparks(!!options.low);
    this.scene.fog = new THREE.Fog('#0f2322', 60, 200);
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.04;
    Object.assign(this.sun.shadow.camera, { left: -27, right: 27, top: 20, bottom: -20, near: 5, far: 110 });
    this.scene.add(this.sun, this.sun.target, this.air, this.sparks.root, this.marker);
    this.buildMarker();
    this.hush.renderOrder = -2;
    const lamp = new THREE.DirectionalLight('#ffe2ae', 2.4);
    lamp.position.set(4, 9, 6);
    this.diceScene.add(new THREE.HemisphereLight('#fff6e0', '#6a5a80', 1.6), lamp, this.hush);
    this.unlisten = listen(canvas, { drag: (x, y) => this.push(() => this.rig.pan(x, y)), zoom: (by, at) => this.push(() => this.rig.zoom(by, at)), tap: (at) => this.tap(at) });
    canvas.addEventListener('webglcontextlost', this.onLost);
    canvas.addEventListener('webglcontextrestored', this.onBack);
    document.addEventListener('visibilitychange', this.onHide);
    this.applyQuality();
    this.onHide();
  }

  // Loading ---------------------------------------------------------------

  load(view: GameView): void {
    this.moves.finish();
    const low = this.pace.level >= 3;
    if (this.set?.key !== keyOf(view) || this.set.low !== low) this.build(view, low);
    this.seat(view);
    this.bounces.clear();
    this.sync(view);
    this.dim = this.dark ? 1 : 0;
    this.shot = { kind: 'home' };
    this.homeAt = Infinity;
    this.freeUntil = 0;
    this.last = 0;
    this.resize(true);
    this.pace.pardon(3);
    void this.warmDice(view);
  }

  /** Paintings or big names on the place tiles. Works at any time. */
  /** How loud the scenery is. Works before and after loading, and during a game. */
  setClarity(level: Clarity): void {
    this.clarity = level;
    this.set?.quieten(level);
  }

  setLook(look: TileLook): void {
    this.tileLook = look;
    this.set?.tiles.setLook(look);
  }

  /** Wider or narrower road, 100 is normal. Works before and after loading, and during a game. */
  setRoad(percent: number): void {
    if (percent === this.road) return;
    this.road = percent;
    if (this.view && this.set) this.rebuild(this.set.low);
  }

  /** A new set in the middle of a game. Whatever is moving goes on. */
  private rebuild(low: boolean): void {
    const { shot, homeAt } = this;
    const view = this.view!;
    this.build(view, low);
    this.resize(true);
    for (const [index, tile] of view.tiles.entries()) {
      if (tile.kind === 'place') this.deed(index, view.deeds[tile.place]?.owner ?? null, view.deeds[tile.place]?.level ?? 0);
    }
    [this.shot, this.homeAt] = [shot, homeAt];
    this.pace.pardon(3);
  }

  private build(view: GameView, low: boolean): void {
    this.strip();
    const road = roadOf(view.board, view.shape, this.road);
    const track = new Track(road);
    const make = SCENERY[view.board] ?? Object.values(SCENERY)[0];
    const scenery = make(road, { low });
    const quieten = calm(scenery.root, view.board);
    quieten(this.clarity);
    const { look } = scenery;
    const { maxTextureSize } = this.renderer.capabilities;
    // Large pictures only where the graphics card has room for them.
    const most = maxTextureSize >= 16_384 && !low ? 6144 : Math.min(maxTextureSize, 4096);
    const set: Set3D = {
      key: keyOf(view), low, track, look, scenery, quieten,
      road: makeRoadway(track, look.road, low),
      tiles: new Tiles(track, view.tiles, low, most, Math.min(16, this.renderer.capabilities.getMaxAnisotropy()), this.tileLook, (place) => priceOf(view, place)),
      deeds: new Deeds(track, view.tiles),
      bulbs: new Bulbs(track, low),
      gates: new Map(), specials: new Map(),
    };
    view.tiles.forEach((tile, index) => {
      const spot = road.tiles[index];
      if (tile.kind === 'gate') {
        const gate = makeGate(tile.city);
        gate.root.position.set(spot.x, spot.y + 0.1, spot.z);
        gate.root.rotation.y = spot.heading;
        gate.root.scale.z = Math.max(1, road.size);
        this.shade(gate.root);
        set.gates.set(index, gate);
        this.scene.add(gate.root);
      } else if (tile.kind === 'special') {
        const side = track.sideSpot(index);
        const model = makeSpecial(tile.special);
        model.root.position.set(side.x, side.y, side.z);
        model.root.scale.setScalar(side.size);
        this.shade(model.root);
        set.specials.set(index, { ...model, size: side.size });
        this.scene.add(model.root);
      }
    });
    this.scene.add(scenery.root, set.road, set.tiles.root, set.deeds.root, set.bulbs.root);
    this.beam.map = this.hush.material.map = set.bulbs.glow;
    this.hush.material.needsUpdate = true;
    this.beam.needsUpdate = true;
    this.set = set;
    const edge = track.shapes.flatMap((shape) => shape.edge);
    const round = (x: number, y: number, z: number, wide: number): P3[] => [[x - wide, y, z], [x + wide, y, z], [x, y, z - wide], [x, y, z + wide]];
    const tall = road.plots.flatMap((plot, i) => (i % 6 === 0 ? [] : [...round(plot.x, plot.y, plot.z, 1.2), ...round(plot.x, plot.y + (isPlaceTile(i) ? 2.2 : 1.6), plot.z, 0.8)]));
    const arches = road.tiles.filter((_, i) => i % 6 === 0).flatMap((tile) => round(tile.x, tile.y + 4.5, tile.z, 2.1));
    this.rig.board([...edge, ...tall, ...arches]);
    this.size = { w: 0, h: 0 };
  }

  private shade(root: THREE.Object3D): void {
    root.traverse((item) => {
      if (item instanceof THREE.Mesh) item.castShadow = true;
    });
  }

  /** Vehicles and flags for exactly these players. */
  private seat(view: GameView): void {
    const same = view.players.length === this.cars.size && view.players.every((player) => this.cars.get(player.id)?.vehicle === player.vehicle);
    if (same) return;
    this.set?.deeds.clear();
    this.dropCars();
    for (const player of view.players) {
      const car = new Car(player, !!this.options.silent, this.beam);
      this.cars.set(player.id, car);
      this.scene.add(car.root);
      const cloth = clothOf(car.color, this.portrait(car), this.time);
      this.cloths.push(cloth);
      this.owners.set(player.id, { color: car.color, cloth });
    }
  }

  /** Photographs a vehicle for its flag, using the board's own canvas just before the next frame covers it. */
  private portrait(car: Car): HTMLCanvasElement | null {
    if (this.lost) return null;
    this.renderer.setSize(256, 256, false);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#fff3da');
    scene.add(new THREE.HemisphereLight('#fff6e0', '#24504c', 2.2));
    const lamp = new THREE.DirectionalLight('#ffe2ae', 2.6);
    lamp.position.set(3, 6, 5);
    scene.add(lamp);
    const eye = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
    eye.position.set(3, 2.5, 5);
    eye.lookAt(0, 0.72, 0);
    const home = car.body.parent!;
    scene.add(car.body);
    this.renderer.setViewport(0, 0, 256, 256);
    this.renderer.clear();
    this.renderer.render(scene, eye);
    home.add(car.body);
    const picture = document.createElement('canvas');
    picture.width = picture.height = 256;
    picture.getContext('2d')!.drawImage(this.canvas, 0, 0, 256, 256);
    this.size = { w: 0, h: 0 };
    return picture;
  }

  /** Corrects whatever differs from the real game, without a show. */
  sync(view: GameView): void {
    if (this.set && this.set.key !== keyOf(view)) return this.load(view);
    const { set } = this;
    if (!set) return;
    if (view.players.some((player) => !this.cars.has(player.id))) this.seat(view);
    this.view = view;
    const moved = new Set<number>();
    for (const player of view.players) {
      const car = this.cars.get(player.id);
      if (!car || car.busy) continue;
      if (car.out !== player.out || car.tile !== player.tile || !car.root.userData.placed) {
        moved.add(car.tile).add(player.tile);
        car.tile = player.tile;
        car.out = player.out;
        car.root.userData.placed = true;
        car.shrink = 1;
      }
      car.root.visible = !player.out;
    }
    moved.forEach((tile) => this.park(tile));
    set.track.road.tiles.forEach((_, index) => {
      const tile = view.tiles[index];
      if (tile.kind !== 'place') return;
      const deed = view.deeds[tile.place];
      this.deed(index, deed?.owner ?? null, deed?.level ?? 0);
    });
    this.dark = view.darkUntil !== null;
    this.setTurn(view.ask.ask === 'over' ? null : view.players[view.turn]?.id ?? null);
  }

  // Events ----------------------------------------------------------------

  /** `still` is called when thrown dice have come to rest, a little before this ends. */
  async play(event: GameEvent, still?: () => void): Promise<void> {
    if (!this.set || this.gone) return;
    try {
      await this.perform(event, still);
    } catch (error) {
      // Somebody closed the board in the middle of a show, so what it was showing is gone.
      if (!this.gone) throw error;
    }
  }

  private async perform(event: GameEvent, still?: () => void): Promise<void> {
    switch (event.e) {
      case 'turn': return this.onTurn(event.who);
      case 'dice': return this.onDice(event, still);
      case 'move': return this.onMove(event);
      case 'fly': return this.onFly(event);
      case 'gate': return this.onGate(event);
      case 'bought': return this.onBought(event);
      case 'upgrade': return this.onUpgrade(event);
      case 'sold': return this.onSold(event);
      case 'rent': return this.onRent(event);
      case 'qabza': return this.onQabza(event);
      case 'qabzaEnd': return this.onQabzaEnd(event);
      case 'offerEnd': return this.onTrade(event);
      case 'bankrupt': return this.onBankrupt(event.who);
      case 'dark': return this.onDark(event.on);
      case 'mehngai': return this.onMehngai(event.first);
    }
  }

  private async onTurn(who: string): Promise<void> {
    const car = this.cars.get(who);
    this.hideDice();
    this.setTurn(who);
    if (!car) return;
    this.look({ kind: 'watch', at: () => car.root.position, across: 21 });
    await this.moves.run(1.05, (k) => (this.markerDrop = 1 - outBack(Math.min(1, k * 1.6))));
    this.rest(1.1);
  }

  private async onDice(event: Of<'dice'>, still?: () => void): Promise<void> {
    const car = this.cars.get(event.who);
    if (car) this.look({ kind: 'watch', at: () => car.root.position, across: 24 });
    // The dice make their own sounds, so a silent board only turns to the player.
    if (this.options.silent) return this.rest(2);
    const dice = this.takeDice();
    this.diceShown = true;
    const { material } = this.hush;
    if (this.moves.skip) {
      // Nobody is looking. The dice lie there with their numbers when somebody comes back.
      material.opacity = DIM;
      dice.lay(event.dice, event.skin);
      return this.rest(2);
    }
    void this.moves.run(0.3, (k) => (material.opacity = k * DIM));
    // A hidden page or a stuck throw must never hold up the game.
    await Promise.race([dice.throw(event.dice, event.skin).catch((error) => console.error('The dice did not roll', error)), this.moves.run(6)]);
    still?.();
    await this.moves.run(1);
    this.rest(2);
  }

  private takeDice(): ReturnType<typeof makeDice> {
    if (!this.dice) {
      this.dice = makeDice();
      this.diceScene.add(this.dice.root);
    }
    return this.dice;
  }

  /** Paints this game's five dice while nothing else happens, so the first throw does not stutter. */
  private async warmDice(view: GameView): Promise<void> {
    if (this.options.silent) return;
    for (const skin of Object.values(view.dice)) {
      await new Promise((later) => setTimeout(later, 350));
      if (this.gone || this.view?.board !== view.board) return;
      if (!this.diceShown) this.takeDice().prepare(skin);
    }
  }

  private hideDice(): void {
    this.dice?.hide();
    this.diceShown = false;
  }

  private async onMove({ who, from, to, steps }: Of<'move'>): Promise<void> {
    const car = this.cars.get(who);
    const { track } = this.set!;
    if (!car) return;
    if (!this.moves.skip) this.hideDice();
    if (!steps || this.moves.skip) {
      this.jump(car, to);
      return;
    }
    if (car.tile !== from) this.jump(car, from);
    car.busy = true;
    car.tile = to;
    car.wake(true);
    const count = Math.abs(steps);
    const way = Math.sign(steps);
    const each = Math.min(0.28, 3 / count);
    const start = posed(track, from, car.slot);
    const startSize = car.slot.size;
    const seats = this.seats(to);
    const end = seats.find(([id]) => id === who)![1];
    const stop = posed(track, to, end);
    this.park(from, who, true);
    this.look({ kind: 'chase', car });
    let hops = 0;
    let bank = 0;
    await this.moves.run(each * count, (k, dt) => {
      const gone = k * count;
      const step = Math.min(count - 1, Math.floor(gone));
      const part = gone - step;
      // Half even, half eased: it keeps rolling but still counts the tiles.
      const along = from + way * (step + mix(part, smooth(part), 0.55));
      let pose: Pose = driven(track, along / TILE_COUNT);
      const out = clamp(gone, 0, 1);
      const into = clamp(gone - (count - 1), 0, 1);
      if (out < 1) pose = between(start, pose, smooth(out));
      if (into > 0) pose = between(pose, stop, smooth(into));
      const jump = this.calm ? 0 : Math.sin(Math.PI * part);
      car.pose({ ...pose, y: pose.y + jump * 0.42 }, mix(mix(startSize, 1, smooth(out)), end.size, smooth(into)));
      const lean = this.calm ? 0 : clamp(track.bend(along / TILE_COUNT) * way * -0.34, -0.3, 0.3);
      bank += (lean - bank) * Math.min(1, dt * 9);
      car.body.rotation.x = bank;
      car.body.rotation.z = jump * 0.07 * way;
      car.body.scale.set(1 + jump * 0.03, 1 + (0.5 - Math.abs(part - 0.5)) * 0.1 - 0.03, 1);
      car.go = Math.min(1, gone * 1.4 + 0.25, (count - gone) * 1.2 + 0.1);
      if (Math.floor(gone) > hops) {
        hops = Math.floor(gone);
        this.noise('hop', { pitch: Math.min(2.1, 1 + (hops - 1) * 0.075) });
        const at = car.root.position.clone();
        if (!this.calm) this.sparks.puff(at.setY(at.y + 0.05), this.pace.level > 1 ? 2 : 4);
        void this.press((from + way * hops + TILE_COUNT * 9) % TILE_COUNT);
      }
    });
    car.body.rotation.set(0, 0, 0);
    car.body.scale.setScalar(1);
    car.stop();
    car.slot = end;
    car.busy = false;
    this.park(to, who, true);
    this.settle(car);
    this.rest(1.5);
  }

  /** A short glow on the tile that was just touched. */
  private press(index: number): Promise<void> {
    const { tiles } = this.set!;
    return this.moves.run(0.36, (k) => tiles.flash(index, (1 - k) * 0.85));
  }

  private async onFly({ who, to }: Of<'fly'>): Promise<void> {
    const car = this.cars.get(who);
    const { track } = this.set!;
    if (!car) return;
    this.hideDice();
    if (this.moves.skip) return this.jump(car, to);
    const from = car.tile;
    const start = posed(track, from, car.slot);
    const startSize = car.slot.size;
    car.busy = true;
    car.tile = to;
    car.wake(true);
    const end = this.seats(to).find(([id]) => id === who)![1];
    const stop = posed(track, to, end);
    const high = 5 + Math.hypot(stop.x - start.x, stop.z - start.z) * 0.16;
    this.park(from, who, true);
    this.look({ kind: 'watch', at: () => car.root.position, across: 26 });
    this.noise('whoosh');
    this.sparks.puff(car.root.position, 8, '#f3dfb8', 1.5);
    await this.moves.run(this.calm ? 0.6 : 1.35, (k) => {
      const e = smooth(k);
      const pose = between(start, stop, e);
      car.pose({ ...pose, y: pose.y + Math.sin(Math.PI * e) * high, heading: pose.heading + (this.calm ? 0 : e * Math.PI * 4) }, mix(startSize, end.size, e));
      car.go = Math.sin(Math.PI * k);
    });
    this.sparks.puff(car.root.position, 10, '#f3dfb8', 1.7);
    this.rig.shake(0.4);
    this.noise('thud');
    car.stop();
    car.slot = end;
    car.busy = false;
    this.park(to, who, true);
    this.settle(car);
    this.rest(1.2);
  }

  private async onGate({ who, city }: Of<'gate'>): Promise<void> {
    const { track, gates } = this.set!;
    const index = this.view!.tiles.findIndex((tile) => tile.kind === 'gate' && tile.city === city);
    const gate = gates.get(index);
    const car = this.cars.get(who);
    if (!gate) return;
    const spot = track.road.tiles[index];
    const at = new THREE.Vector3(spot.x, spot.y + 3.4, spot.z);
    this.noise('gate');
    this.sparks.confetti(at, 28, ['#f7a81b', '#fff3da', CITIES[city].color, '#e5408b']);
    if (car) this.sparks.coins(at, car.root.position.clone().setY(car.root.position.y + 0.6), 10);
    await this.moves.run(0.75, (k) => {
      const up = Math.sin(k * Math.PI * 3) * (1 - k) * 0.16;
      gate.root.scale.set(1 - up * 0.4, 1 + up, 1 - up * 0.4);
    });
  }

  private async onBought({ who, place }: Of<'bought'>): Promise<void> {
    const { deeds } = this.set!;
    const index = this.indexOf(place);
    if (index < 0) return;
    this.watchPlace(index);
    this.deed(index, who, 0);
    await deeds.land(index, this.moves, () => this.slam(index, 'stamp', 0.35));
    this.sparks.confetti(deeds.top(index), 22, [this.owners.get(who)?.color ?? '#f7a81b', '#fff3da']);
    await this.moves.run(0.3);
    this.rest(1);
  }

  private async onUpgrade({ who, place, level }: Of<'upgrade'>): Promise<void> {
    const { deeds } = this.set!;
    const index = this.indexOf(place);
    if (index < 0) return;
    this.watchPlace(index);
    if (level > 1) await deeds.leave(index, this.moves);
    this.deed(index, who, level);
    await deeds.land(index, this.moves, () => this.slam(index, 'build', 0.45 + level * 0.12));
    this.noise('levelup', { pitch: 0.94 + level * 0.06 });
    this.sparks.confetti(deeds.top(index), 16 + level * 14);
    await deeds.bounce(index, this.moves, 0.16);
    this.rest(1);
  }

  private slam(index: number, id: 'stamp' | 'build', strong: number): void {
    this.noise(id);
    this.rig.shake(strong);
    const plot = this.set!.deeds.plots.get(index)!;
    this.sparks.puff(plot.spot, 10, '#f3dfb8', 1.5);
    void this.press(index);
  }

  private async onSold({ who, place, level }: Of<'sold'>): Promise<void> {
    const { deeds } = this.set!;
    const index = this.indexOf(place);
    if (index < 0) return;
    this.watchPlace(index);
    const at = deeds.top(index);
    await deeds.leave(index, this.moves);
    this.noise('sold');
    this.sparks.puff(at, 9, '#fff3da', 1.4);
    const car = this.cars.get(who);
    if (car) this.sparks.coins(at, car.root.position.clone().setY(car.root.position.y + 0.6), 8);
    this.deed(index, level > 0 ? who : null, Math.max(0, level - 1));
    await deeds.bounce(index, this.moves);
    this.rest(0.9);
  }

  private async onRent({ from, place, size }: Of<'rent'>): Promise<void> {
    const { deeds } = this.set!;
    const index = this.indexOf(place);
    const car = this.cars.get(from);
    if (!car || index < 0) return;
    const grade = { small: 0, big: 1, tabahi: 2 }[size];
    const goal = deeds.top(index);
    const middle = car.root.position.clone().lerp(goal, 0.5);
    this.look({ kind: 'watch', at: () => middle, across: 17, pitch: 0.78 });
    const purse = car.root.position.clone().setY(car.root.position.y + 0.9);
    this.sparks.coins(purse, goal, [9, 18, 34][grade], 1 + grade * 0.14);
    if (grade === 2) this.rig.shake(0.85);
    let next = 0.32;
    await this.moves.run([1.1, 1.35, 1.7][grade], (k) => {
      const hurt = Math.sin(Math.PI * Math.min(1, k * 1.05));
      car.body.scale.setScalar(1 - hurt * [0.2, 0.32, 0.46][grade]);
      const wild = this.calm ? 0 : hurt * [0.05, 0.08, 0.13][grade];
      car.body.position.x = Math.sin(this.time.value * 47) * wild;
      car.body.rotation.y = Math.sin(this.time.value * 39) * wild * 1.3;
      // The owner's flag or building gulps while the coins drop in.
      if (k > next && k < 0.95) {
        next += 0.34;
        void deeds.bounce(index, this.moves, 0.16 + grade * 0.06);
      }
    });
    car.body.scale.setScalar(1);
    car.body.position.set(0, 0, 0);
    car.body.rotation.set(0, 0, 0);
    this.rest(0.8);
  }

  private async onQabza({ who, place }: Of<'qabza'>): Promise<void> {
    const { deeds, tiles } = this.set!;
    const index = this.indexOf(place);
    if (index < 0) return;
    const spot = deeds.plots.get(index)!.spot;
    this.look({ kind: 'watch', at: () => spot, across: 14, pitch: 0.7 });
    const color = this.owners.get(who)?.color ?? '#e4382b';
    const was = this.owners.get(deeds.plots.get(index)!.owner ?? '')?.color ?? null;
    this.sparks.puff(spot, 12, '#e4382b', 1.6);
    this.rig.shake(0.5);
    void deeds.bounce(index, this.moves, 0.4);
    // The frame wavers between both colours, slowly enough not to flash.
    let mine = false;
    await this.moves.run(1.3, (k) => {
      const now = k < 1 && Math.floor(k * 4) % 2 === 0;
      if (now !== mine) tiles.own(index, (mine = now) ? color : was);
    });
    tiles.own(index, was);
  }

  private async onQabzaEnd({ who, place, won }: Of<'qabzaEnd'>): Promise<void> {
    const { deeds } = this.set!;
    const index = this.indexOf(place);
    if (index < 0) return;
    this.watchPlace(index);
    if (won) {
      this.noise('padlock');
      await deeds.leave(index, this.moves);
      this.deed(index, who, 0);
      await deeds.land(index, this.moves, () => this.slam(index, 'stamp', 0.6));
      this.sparks.confetti(deeds.top(index), 30, [this.owners.get(who)?.color ?? '#f7a81b', '#fff3da']);
      await this.moves.run(0.3);
    } else {
      this.noise('doorslam');
      this.rig.shake(0.3);
      this.sparks.puff(deeds.plots.get(index)!.spot, 8);
      await deeds.bounce(index, this.moves, 0.5);
    }
    this.rest(1);
  }

  /** A finished trade: every place that changed hands gets its new flag together. */
  private async onTrade({ trade, how }: Of<'offerEnd'>): Promise<void> {
    if (how !== 'done') return;
    const { deeds } = this.set!;
    const swaps = [...trade.give.places.map((place) => [place, trade.to]), ...trade.get.places.map((place) => [place, trade.from])];
    this.look({ kind: 'all' });
    await Promise.all(swaps.map(async ([place, owner]) => {
      const index = this.indexOf(place);
      const plot = deeds.plots.get(index);
      if (!plot) return;
      const { level } = plot;
      await deeds.leave(index, this.moves);
      this.deed(index, owner, level);
      await deeds.land(index, this.moves, () => this.slam(index, 'stamp', 0.2));
    }));
    this.rest(0.8);
  }

  private async onBankrupt(who: string): Promise<void> {
    const car = this.cars.get(who);
    const { deeds } = this.set!;
    if (!car) return;
    this.look({ kind: 'watch', at: () => car.root.position, across: 18 });
    car.busy = true;
    const mine = [...deeds.plots.values()].filter((plot) => plot.owner === who).map((plot) => plot.index);
    await this.moves.run(0.8, (k) => {
      car.body.rotation.x = outBack(smooth(k)) * 1.45;
      car.body.position.y = Math.sin(Math.PI * k) * 0.8 + k * 0.35;
    });
    this.rig.shake(0.45);
    this.sparks.puff(car.root.position, 14, '#cbbfae', 1.6);
    this.look({ kind: 'all' });
    await Promise.all(mine.map(async (index, i) => {
      await this.moves.run(Math.min(0.5, i * 0.07));
      const at = deeds.top(index);
      await deeds.leave(index, this.moves);
      this.sparks.puff(at, 3, '#fff3da');
      this.deed(index, null, 0);
    }));
    await this.moves.run(0.35, (k) => {
      car.shrink = 1 - k;
      this.settle(car);
    });
    car.root.visible = false;
    car.body.rotation.set(0, 0, 0);
    car.body.position.set(0, 0, 0);
    car.shrink = 1;
    car.out = true;
    car.busy = false;
    this.park(car.tile, undefined, true);
    this.rest(0.4);
  }

  /** Prices go up: a wave runs round the road, and everybody on it gets a fright. The first time a big scene covers the board. */
  private async onMehngai(first: boolean): Promise<void> {
    if (first || this.calm || this.moves.skip) return;
    let at = -1;
    await this.moves.run(1.2, (k) => {
      while (at < Math.floor(k * (TILE_COUNT - 1))) void this.press(++at);
      for (const car of this.cars.values()) {
        if (car.busy || car.out) continue;
        const part = clamp((k * TILE_COUNT - car.tile) / 6, 0, 1);
        car.body.position.y = Math.sin(Math.PI * part) * 0.7;
      }
    });
    for (const car of this.cars.values()) car.body.position.y = 0;
  }

  private async onDark(on: boolean): Promise<void> {
    this.dark = on;
    this.noise(on ? 'power-off' : 'power-on');
    this.look({ kind: 'all' });
    const from = this.dim;
    await this.moves.run(on ? 1.1 : 0.9, (k) => (this.dim = mix(from, on ? 1 : 0, smooth(k))));
    this.rest(0.6);
  }

  // Helpers for events ------------------------------------------------------

  private indexOf(place: string): number {
    return this.view?.tiles.findIndex((tile) => tile.kind === 'place' && tile.place === place) ?? -1;
  }

  private watchPlace(index: number): void {
    const plot = this.set!.deeds.plots.get(index)!;
    const tile = this.set!.track.road.tiles[index];
    const at = plot.spot.clone().lerp(new THREE.Vector3(tile.x, tile.y, tile.z), 0.4);
    this.look({ kind: 'watch', at: () => at, across: 17 });
  }

  private deed(index: number, owner: string | null, level: number): void {
    const { deeds, tiles } = this.set!;
    const plot = deeds.plots.get(index);
    if (!plot || (plot.owner === owner && plot.level === level)) return;
    const look = owner ? this.owners.get(owner) ?? null : null;
    if (plot.owner !== owner) tiles.own(index, look?.color ?? null);
    deeds.set(index, owner, level, look);
  }

  /** Who stands where on one tile. */
  private seats(tile: number): [string, ReturnType<typeof parking>[number]][] {
    const here = [...this.cars.values()].filter((car) => car.tile === tile && !car.out);
    const { road } = this.set!.track;
    const { heading } = road.tiles[tile];
    // Park on the side away from the camera, so the name on the tile stays free.
    const far = Math.cos(heading - this.rig.turn) >= 0 ? -1 : 1;
    const slots = parking(here.length, far, road.size);
    return here.map((car, i) => [car.id, slots[i]]);
  }

  /** Lines everyone on this tile up again. */
  private park(tile: number, except?: string, slide = false): void {
    const { track } = this.set!;
    for (const [id, slot] of this.seats(tile)) {
      const car = this.cars.get(id)!;
      if (id === except || car.busy) continue;
      const before = car.slot;
      car.slot = slot;
      if (!slide) this.settle(car);
      else if (before.at[0] !== slot.at[0] || before.at[1] !== slot.at[1] || before.size !== slot.size) {
        const [a, b] = [posed(track, tile, before), posed(track, tile, slot)];
        void this.moves.run(0.3, (k) => !car.busy && car.tile === tile && car.pose(between(a, b, smooth(k)), mix(before.size, slot.size, smooth(k))));
      }
    }
  }

  private settle(car: Car): void {
    car.pose(posed(this.set!.track, car.tile, car.slot), car.slot.size);
  }

  private jump(car: Car, to: number): void {
    const from = car.tile;
    car.tile = to;
    this.park(from);
    this.park(to);
  }

  private setTurn(who: string | null): void {
    this.turnOf = who;
    const car = who ? this.cars.get(who) : null;
    this.cars.forEach((other) => !other.busy && other.wake(other === car && this.pace.level < 3));
    if (car) {
      this.markerPaint.color.set(car.color);
      this.markerPaint.emissive.set(car.color);
    }
  }

  private noise(...[id, more]: Parameters<typeof sound>): void {
    if (!this.options.silent) sound(id, more);
  }

  // Camera ------------------------------------------------------------------

  private look(shot: Shot): void {
    if (this.time.value < this.freeUntil) return;
    this.shot = this.calm && shot.kind === 'chase' ? { kind: 'all' } : shot;
    this.homeAt = Infinity;
  }
  private rest(seconds: number): void {
    this.homeAt = this.time.value + seconds;
  }

  /** The player moved the camera. It is left alone for a while. */
  private push(change: () => void): void {
    this.shot = { kind: 'free' };
    this.freeUntil = this.time.value + 9;
    this.homeAt = this.freeUntil;
    change();
    if (!this.options.keep) return;
    this.rig.hold();
    this.options.moved?.(true);
  }

  /** Pushes the board by parts of the screen and zooms around a point on it, all from 0 to 1. For the host's phone. */
  move(dx: number, dy: number, by: number, at: [number, number]): void {
    const { w, h } = this.size;
    if (![dx, dy, by, ...at].every(Number.isFinite)) return;
    this.push(() => {
      this.rig.pan(clamp(dx, -1, 1) * w, clamp(dy, -1, 1) * h);
      if (by !== 1) this.rig.zoom(clamp(by, 0.4, 2.5), { x: clamp(at[0], 0, 1) * w, y: clamp(at[1], 0, 1) * h });
    });
  }

  private release(): void {
    this.rig.release();
    this.options.moved?.(false);
  }

  setScale(percent: number): void {
    this.release();
    this.rig.scale = clamp(percent, 50, 160) / 100;
  }

  nudge(key: PadKey): void {
    const step = Math.min(this.size.w, this.size.h) * 0.22;
    const ways: Partial<Record<PadKey, () => void>> = {
      left: () => this.rig.pan(step, 0), right: () => this.rig.pan(-step, 0), up: () => this.rig.pan(0, step), down: () => this.rig.pan(0, -step),
      in: () => this.rig.zoom(1.28), out: () => this.rig.zoom(1 / 1.28),
    };
    const way = ways[key];
    if (way) this.push(way);
    else if (key === 'back') this.overview();
  }

  overview(): void {
    this.release();
    this.freeUntil = 0;
    this.shot = { kind: 'all' };
    this.homeAt = Infinity;
  }

  focusOn(playerId: string): void {
    const car = this.cars.get(playerId);
    if (!car) return;
    this.freeUntil = 0;
    this.look({ kind: 'watch', at: () => car.root.position, across: 15 });
    this.rest(6);
  }

  /** Shows one tile, for example the one a phone just asked about. */
  focusTile(index: number): void {
    const tile = this.set?.track.road.tiles[index];
    if (!tile) return;
    const at = new THREE.Vector3(tile.x, tile.y, tile.z);
    this.shot = { kind: 'watch', at: () => at, across: 13 };
    this.freeUntil = this.time.value + 9;
    this.homeAt = this.freeUntil;
    void this.press(index);
  }

  setInsets(insets: Insets): void {
    this.insets = insets;
    this.size = { w: 0, h: 0 };
  }

  get scenery(): Scenery | null {
    return this.set?.scenery ?? null;
  }
  get eye(): THREE.PerspectiveCamera {
    return this.rig.eye;
  }
  vehicleAt(playerId: string): THREE.Group | null {
    return this.cars.get(playerId)?.root ?? null;
  }
  /** Pixels from the top left of the canvas to the middle of this player's vehicle. */
  screenOf(playerId: string): { x: number; y: number } {
    const car = this.cars.get(playerId);
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!car) return { x: w / 2, y: h / 2 };
    const at = car.root.position.clone().setY(car.root.position.y + 0.6).project(this.rig.eye);
    return { x: (at.x * 0.5 + 0.5) * w, y: (0.5 - at.y * 0.5) * h };
  }

  // Touch -------------------------------------------------------------------

  private tap({ x, y }: { x: number; y: number }): void {
    const { set } = this;
    if (!set) return;
    const { clientWidth: w, clientHeight: h } = this.canvas;
    const ray = new THREE.Raycaster();
    const aim = (dx: number, dy: number) => ray.setFromCamera(new THREE.Vector2(((x + dx) / w) * 2 - 1, 1 - ((y + dy) / h) * 2), this.rig.eye);
    const thing = (): { name: string; far: number } | null => {
      let best: { name: string; far: number } | null = null;
      for (const [name, part] of Object.entries(set.scenery.touch)) {
        const hit = ray.intersectObject(part, true)[0];
        if (hit && (!best || hit.distance < best.far)) best = { name, far: hit.distance };
      }
      return best;
    };
    const touched = (name: string) => {
      this.bounce(set.scenery.touch[name]);
      this.options.touch?.(name);
    };
    aim(0, 0);
    const [hit, tile] = [thing(), this.tileUnder(ray.ray)];
    // Whatever is on top was meant. The sea runs on below the road, for one.
    if (hit && (!tile || hit.far < tile.far)) return touched(hit.name);
    if (!tile) {
      // Fingers are wide, so the points around the tap count too.
      for (const [dx, dy] of [[0, -11], [11, 0], [0, 11], [-11, 0]]) {
        aim(dx, dy);
        const near = thing();
        if (near) return touched(near.name);
      }
      return;
    }
    this.options.tile?.(tile.index);
    if (this.view?.tiles[tile.index].kind === 'place') this.options.touch?.(`place:${tile.index}`);
  }

  /** The tile a ray meets first. The road is not flat on every board, so each tile is tried at its own height. */
  private tileUnder({ origin, direction }: THREE.Ray): { index: number; far: number } | null {
    const { track } = this.set!;
    let found: { index: number; far: number } | null = null;
    track.road.tiles.forEach((tile, index) => {
      const far = (tile.y + TILE_TOP - origin.y) / direction.y;
      if (far <= 0 || (found && found.far < far)) return;
      const spot = track.local(index, origin.x + direction.x * far, origin.z + direction.z * far);
      if (inside(spot, track.shapes[index].outline)) found = { index, far };
    });
    return found;
  }

  private bounce(thing: THREE.Object3D): void {
    const now = this.bounces.get(thing);
    if (now) now.age = 0;
    else this.bounces.set(thing, { size: thing.scale.clone(), age: 0 });
  }

  // Frames ------------------------------------------------------------------

  private frame = (ms: number): void => {
    const now = ms / 1000;
    const gap = this.last ? now - this.last : 0;
    this.last = now;
    const dt = Math.min(0.05, gap);
    const t = (this.time.value += dt);
    const { set } = this;
    this.resize();
    if (!set || !this.size.w) return;
    if (!this.options.steady && this.pace.add(gap)) this.slower();
    this.moves.update(dt);
    if (t > this.homeAt) {
      this.shot = { kind: 'home' };
      this.homeAt = Infinity;
    }
    this.aim();
    this.rig.update(t, dt, this.shot.kind === 'chase' ? 6.5 : this.shot.kind === 'free' ? 11 : 3.6);
    this.cars.forEach((car) => car.update(t, dt));
    this.moveMarker(t);
    set.scenery.update(t, dt);
    set.deeds.update(t, dt);
    set.gates.forEach((gate, index) => {
      // A gate turns its name board to the front of the table. On a turned board the front is elsewhere.
      const { heading } = set.track.road.tiles[index];
      gate.root.rotation.y = heading - this.rig.turn;
      gate.update?.(t, dt);
      gate.root.rotation.y = heading;
    });
    set.specials.forEach((model) => model.update?.(t, dt));
    this.bounces.forEach((item, thing) => {
      item.age += dt;
      const k = Math.min(1, item.age / 0.55);
      const up = Math.sin(k * Math.PI * 3) * (1 - k) * 0.3;
      thing.scale.set(item.size.x * (1 - up * 0.4), item.size.y * (1 + up), item.size.z * (1 - up * 0.4));
      if (k < 1) return;
      thing.scale.copy(item.size);
      this.bounces.delete(thing);
    });
    this.sparks.update(dt);
    set.tiles.update(this.renderer);
    this.light(t);
    this.renderer.clear();
    this.renderer.render(this.scene, this.rig.eye);
    const { calls, triangles } = this.renderer.info.render;
    this.stats = { calls, triangles, level: this.pace.level };
    if (this.dice) {
      this.dice.update(t, dt);
      if (this.diceShown) {
        this.renderer.clearDepth();
        this.renderer.render(this.diceScene, this.diceEye);
      }
    }
  };

  private aim(): void {
    const { shot, rig } = this;
    if (shot.kind === 'home' || shot.kind === 'all') {
      rig.home(this.turnOf ? this.cars.get(this.turnOf)?.root.position ?? null : null, shot.kind === 'all');
    } else if (shot.kind === 'watch') {
      const at = shot.at();
      rig.watch(at, shot.across, Math.max(shot.pitch ?? 0.84, this.overGate(at)));
    }
    else if (shot.kind === 'chase') {
      const { position, rotation } = shot.car.root;
      const heading = rotation.y - rig.turn;
      const ahead = new THREE.Vector3(Math.cos(rotation.y), 0, -Math.sin(rotation.y)).multiplyScalar(1.6).add(position);
      ahead.y = position.y * 0.6;
      // It swings behind the vehicle a little, but never so far that names turn sideways.
      rig.watch(ahead, CHASE, 0.66, Math.cos(heading) * -0.34);
    }
  }

  /** How steeply the camera must look down to see this spot over a City Gate that stands in front of it. */
  private overGate(at: THREE.Vector3): number {
    const { gates, track } = this.set!;
    const [sin, cos] = [Math.sin(this.rig.turn), Math.cos(this.rig.turn)];
    let steep = 0;
    for (const index of gates.keys()) {
      const { x, y, z } = track.road.tiles[index];
      const [dx, dz] = [x - at.x, z - at.z];
      const [front, side] = [dx * sin + dz * cos, Math.abs(dx * cos - dz * sin)];
      if (front > 1.3 && front < 4.6 && side < 2.8) steep = Math.max(steep, Math.atan((y + 4.7 - at.y) / (front - 1)));
    }
    return Math.min(1.25, steep);
  }

  private light(t: number): void {
    const { look, bulbs, tiles } = this.set!;
    const { dim, rig } = this;
    const sky = new THREE.Color(look.sky);
    const night = 1 - clamp(sky.getHSL({ h: 0, s: 0, l: 0 }).l * 2.2, 0, 1);
    this.sun.color.set(look.sun.color).lerp(NIGHT.sun, dim * 0.8);
    this.sun.intensity = look.sun.power * mix(1, 0.16, dim);
    this.air.color.set(look.ambient.sky).lerp(NIGHT.sun, dim * 0.6);
    this.air.groundColor.set(look.ambient.ground).lerp(NIGHT.sky, dim * 0.6);
    this.air.intensity = look.ambient.power * mix(1, 0.27, dim);
    (this.scene.background as THREE.Color | null)?.copy(sky.lerp(NIGHT.sky, dim * 0.9)) ?? (this.scene.background = sky);
    const fog = this.scene.fog as THREE.Fog;
    fog.color.set(look.fog.color).lerp(NIGHT.sky, dim * 0.9);
    // Sceneries choose their haze for a camera about 46 away. Upright phones stand further back.
    const far = Math.max(1, rig.away / 46);
    [fog.near, fog.far] = [look.fog.near * far, look.fog.far * far];
    bulbs.update(t, Math.max(night * 0.45, dim * 0.8));
    tiles.face.emissiveIntensity = mix(0.1, 0.5, dim);
    this.cloths.forEach((cloth) => (cloth.emissiveIntensity = mix(0.4, 0.65, dim)));
    this.beam.opacity = Math.max(dim, night * 0.35);
    this.cars.forEach((car) => (car.beam.visible = this.beam.opacity > 0.03));
  }

  private buildMarker(): void {
    // A fat arrow with a cream edge, as painted on the back of a truck.
    const arrow = (grow: number, deep: number) => {
      const spots = [[0, -0.62], [0.62, 0.08], [0.27, 0.08], [0.27, 0.62], [-0.27, 0.62], [-0.27, 0.08], [-0.62, 0.08]];
      const middle = 0.02;
      const shape = new THREE.Shape(spots.map(([x, y]) => new THREE.Vector2(x + Math.sign(x) * grow, y + Math.sign(y - middle) * grow * (y < -0.5 ? 1.5 : 1))));
      return new THREE.ExtrudeGeometry(shape, { depth: deep, bevelEnabled: false }).translate(0, 0, -deep / 2);
    };
    const cone = new THREE.Mesh(arrow(0, 0.4), this.markerPaint);
    const cap = new THREE.Mesh(arrow(0.12, 0.26), new THREE.MeshStandardMaterial({ color: '#fff3da', emissive: '#fff3da', emissiveIntensity: 0.4, flatShading: true }));
    cone.castShadow = true;
    this.marker.add(cone, cap);
  }

  private moveMarker(t: number): void {
    const car = this.turnOf ? this.cars.get(this.turnOf) : null;
    this.marker.visible = !!car && !car.out && this.shot.kind !== 'chase';
    if (!car) return;
    const jump = this.calm ? 0.2 : Math.abs(Math.sin(t * 3.4)) * 0.42;
    this.marker.position.copy(car.root.position);
    this.marker.position.y += 1.55 * car.root.scale.x + 0.72 + jump + this.markerDrop * 4;
    this.marker.rotation.set(-0.35, this.rig.turn + (this.calm ? 0 : Math.sin(t * 1.7) * 0.5), 0, 'YXZ');
    // Stays easy to see from the overview.
    this.marker.scale.setScalar(clamp(this.rig.away / 34, 0.8, 1.5));
  }

  // Quality, size and the browser --------------------------------------------

  private applyQuality(): void {
    const { level } = this.pace;
    // Names must stay sharp, so shadows and scenery go first and pixels last.
    const most = this.options.low ? (level > 3 ? 1.5 : 2.25) : [2, 2, 1.6, 1.5, 1.25][level];
    // An ordinary TV or monitor gets finer pixels than it can show, which smooths the letters.
    const least = this.options.low ? 1 : [1.5, 1.25, 1, 1, 1][level];
    this.renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, least), most));
    this.renderer.shadowMap.enabled = this.sun.castShadow = level < 1;
    this.size = { w: 0, h: 0 };
  }

  private slower(): void {
    this.applyQuality();
    this.scene.traverse((item) => {
      if (item instanceof THREE.Mesh) for (const material of [item.material].flat()) material.needsUpdate = true;
    });
    if (this.pace.level === 3 && this.view) this.rebuild(true);
  }

  private resize(force = false): void {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h || (!force && w === this.size.w && h === this.size.h)) return;
    this.size = { w, h };
    this.renderer.setSize(w, h, false);
    this.renderer.setViewport(0, 0, w, h);
    const turned = this.rig.screen(w, h, this.insets);
    this.diceEye.aspect = w / h;
    // Two dice need about 7.4 units across, so a narrow screen looks from further away.
    const free = Math.max(80, w - this.insets.left - this.insets.right) / Math.max(80, h - this.insets.top - this.insets.bottom);
    this.diceEye.fov = 30;
    this.diceEye.position.set(0, 10.6, 8.2).multiplyScalar(Math.max(0.84, 1.1 / free));
    this.diceEye.lookAt(0, 0.4, -0.7);
    this.diceEye.setViewOffset(w, h, (this.insets.right - this.insets.left) / 2, (this.insets.bottom - this.insets.top) / 2, w, h);
    if (!this.set || (!turned && !force)) return;
    this.set.tiles.paint(this.rig.turn);
    this.set.deeds.face(this.rig.turn);
    const { road } = this.set.track;
    this.set.specials.forEach((model, index) => (model.root.rotation.y = this.rig.turn + clamp((road.tiles[index].x - model.root.position.x) * 0.14, -0.4, 0.4)));
    for (let tile = 0; tile < TILE_COUNT; tile += 1) this.park(tile);
  }

  private onHide = (): void => {
    const away = document.hidden || this.lost || this.gone;
    this.renderer.setAnimationLoop(away ? null : this.frame);
    this.moves.skip = away;
    this.last = 0;
    this.pace.pardon();
    if (!away) return;
    this.cars.forEach((car) => car.stop());
    this.moves.finish();
  };
  private onLost = (event: Event): void => {
    event.preventDefault();
    this.lost = true;
    this.onHide();
  };
  private onBack = (): void => {
    this.lost = false;
    this.size = { w: 0, h: 0 };
    this.onHide();
  };

  private strip(): void {
    const { set } = this;
    if (!set) return;
    set.scenery.root.removeFromParent();
    set.scenery.dispose();
    set.road.removeFromParent();
    set.road.traverse((item) => item instanceof THREE.Mesh && (item.geometry.dispose(), (item.material as THREE.Material).dispose()));
    set.tiles.dispose();
    set.deeds.dispose();
    set.bulbs.dispose();
    for (const model of [...set.gates.values(), ...set.specials.values()]) {
      model.root.removeFromParent();
      model.dispose();
    }
    this.set = null;
  }

  private dropCars(): void {
    this.cars.forEach((car) => car.dispose());
    this.cars.clear();
    this.owners.clear();
    for (const cloth of this.cloths) {
      cloth.map?.dispose();
      cloth.dispose();
    }
    this.cloths = [];
  }

  dispose(): void {
    this.gone = true;
    this.onHide();
    this.unlisten();
    this.canvas.removeEventListener('webglcontextlost', this.onLost as EventListener);
    this.canvas.removeEventListener('webglcontextrestored', this.onBack);
    document.removeEventListener('visibilitychange', this.onHide);
    this.strip();
    this.dropCars();
    this.sparks.dispose();
    this.dice?.dispose();
    this.hush.geometry.dispose();
    this.hush.material.dispose();
    this.beam.dispose();
    this.marker.traverse((item) => item instanceof THREE.Mesh && (item.geometry.dispose(), (item.material as THREE.Material).dispose()));
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
