import * as THREE from 'three';
import type { TileLook } from '../../content/art';
import { CITIES, SPECIALS } from '../../content/cities';
import { rupees } from '../../content/money';
import { placeById } from '../../content/places';
import type { P3 } from '../../content/road';
import type { CityId, Tile } from '../../content/types';
import { GAP, LINE, fit, ribbon, wordsOf, type Block, type Ribbon } from './letters';
import { ART, SEEN, fetchPaintings, pixelsOf } from './paintings';
import { CITY_ART, SPECIAL_ART } from './pictures';
import { TILE_TOP, inset, middleOf, type P2, type Track } from './shape';

const INK = '#1a1310';
const CREAM = '#fff3da';
const FONT = '"Baloo 2", system-ui, sans-serif';
const RIM = 0.15;
const COLS = 6;
const ROWS = 5;

const mixed = (color: string, other: string, k: number): string => `#${new THREE.Color(color).lerp(new THREE.Color(other), k).getHexString()}`;

/** The 30 painted panels: one picture sheet, one mesh for the faces, one for the raised frames. */
export class Tiles {
  readonly root = new THREE.Group();
  readonly face: THREE.MeshStandardMaterial;
  private canvas = document.createElement('canvas');
  private sheet: THREE.CanvasTexture;
  private frames: THREE.Mesh;
  private faces: THREE.Mesh;
  private flat: Float32Array;
  private parts: [start: number, end: number][] = [];
  private owners: (string | null)[];
  private cell: P2;
  /** Pixels per board unit on the sheet. */
  private fine: number;
  private track: Track;
  private tiles: Tile[];
  private yaw = 0;
  private gone = false;
  private look: TileLook;
  private cost: (place: string) => string;
  /** Paintings by tile, already turned into pixels. */
  private art = new Map<number, HTMLCanvasElement>();
  private arrived: [index: number, image: HTMLImageElement][] = [];
  private ribbons = new Map<number, Ribbon>();
  /** Tiles that have to be drawn again. One is done per frame. */
  private stale = new Set<number>();
  /** The whole sheet is on its way to the graphics card, so single tiles can wait. */
  private whole = true;
  private patch: THREE.CanvasTexture;
  private stop: (() => void) | null = null;

  constructor(track: Track, tiles: Tile[], low: boolean, most: number, sharp: number, look: TileLook, priceOf: (place: string) => number) {
    this.look = look;
    this.cost = (place) => rupees(priceOf(place));
    this.track = track;
    this.tiles = tiles;
    this.owners = tiles.map(() => null);
    const spread = track.shapes.flatMap(({ outline }) => outline);
    this.cell = [Math.max(...spread.map(([x]) => Math.abs(x))) * 2 + 0.1, Math.max(...spread.map(([, y]) => Math.abs(y))) * 2 + 0.1];
    this.fine = Math.min(low ? 128 : 240, most / (this.cell[0] * COLS), most / (this.cell[1] * ROWS));
    this.canvas.width = Math.floor(this.cell[0] * this.fine) * COLS;
    this.canvas.height = Math.floor(this.cell[1] * this.fine) * ROWS;
    this.sheet = new THREE.CanvasTexture(this.canvas);
    const patch = document.createElement('canvas');
    [patch.width, patch.height] = [this.canvas.width / COLS, this.canvas.height / ROWS];
    this.patch = new THREE.CanvasTexture(patch);
    this.patch.colorSpace = THREE.SRGBColorSpace;
    this.sheet.colorSpace = THREE.SRGBColorSpace;
    this.sheet.anisotropy = sharp;
    this.face = new THREE.MeshStandardMaterial({ map: this.sheet, emissiveMap: this.sheet, emissive: '#ffffff', emissiveIntensity: 0.1, roughness: 0.6 });
    this.face.onBeforeCompile = (shader) => {
      // Picks the picture one step finer than usual. The board is always seen at a slant, which would blur the names.
      for (const [chunk, map] of [['map_fragment', 'map'], ['emissivemap_fragment', 'emissiveMap']] as const) {
        const code = THREE.ShaderChunk[chunk].replace(new RegExp(`texture2D\\( ${map}, (\\w+) \\)`), `texture2D( ${map}, $1, -0.75 )`);
        shader.fragmentShader = shader.fragmentShader.replace(`#include <${chunk}>`, code);
      }
    };
    this.faces = new THREE.Mesh(this.faceShape(), this.face);
    this.faces.receiveShadow = true;
    this.frames = new THREE.Mesh(this.frameShape(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, flatShading: true }));
    this.frames.receiveShadow = true;
    this.flat = Float32Array.from(this.frames.geometry.getAttribute('position').array);
    this.root.add(this.faces, this.frames);
    tiles.forEach((_, i) => this.own(i, null));
    this.paint(0);
    this.collect();
    // Letters are drawn again once the real font has arrived.
    void Promise.all([document.fonts?.load(`800 40px ${FONT}`), document.fonts?.load('400 40px "Bowlby One"')]).then(() => !this.gone && this.paint(this.yaw)).catch(() => {});
  }

  private faceShape(): THREE.BufferGeometry {
    const spots: number[] = [];
    const sheet: number[] = [];
    const [wide, high] = this.cell;
    this.track.shapes.forEach(({ rows }, index) => {
      const add = (point: P3) => {
        const [a, b] = this.track.local(index, point[0], point[2]);
        spots.push(point[0], point[1] + TILE_TOP, point[2]);
        sheet.push(((index % COLS) + 0.5 + a / wide) / COLS, 1 - (Math.floor(index / COLS) + 0.5 + b / high) / ROWS);
      };
      for (let i = 0; i < rows.length - 1; i += 1) {
        const [a, b] = [rows[i], rows[i + 1]];
        [a.left, a.right, b.right, a.left, b.right, b.left].forEach(add);
      }
    });
    const made = new THREE.BufferGeometry();
    made.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
    made.setAttribute('uv', new THREE.Float32BufferAttribute(sheet, 2));
    made.computeVertexNormals();
    return made;
  }

  /** A raised edge around every tile. Taller and brighter once someone owns it. */
  private frameShape(): THREE.BufferGeometry {
    const spots: number[] = [];
    this.track.shapes.forEach(({ outline, edge }, index) => {
      const start = spots.length / 3;
      const inner = inset(outline, RIM).map((point) => this.track.world(index, point));
      edge.forEach((a, i) => {
        const j = (i + 1) % edge.length;
        const [b, c, d] = [edge[j], inner[j], inner[i]];
        const low = (p: P3, y: number): P3 => [p[0], y + 0.1, p[2]];
        const high = (p: P3, y: number): P3 => [p[0], y + TILE_TOP + 0.07, p[2]];
        const quad = (p: P3, q: P3, r: P3, s: P3) => spots.push(...p, ...q, ...r, ...p, ...r, ...s);
        quad(high(a, a[1]), high(b, b[1]), high(c, b[1]), high(d, a[1]));
        quad(low(a, a[1]), low(b, b[1]), high(b, b[1]), high(a, a[1]));
        quad(high(d, a[1]), high(c, b[1]), low(c, b[1]), low(d, a[1]));
      });
      this.parts.push([start, spots.length / 3]);
    });
    const made = new THREE.BufferGeometry();
    made.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
    made.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(spots.length), 3));
    made.computeVertexNormals();
    return made;
  }

  /** @param grow 0 to 1 while the frame rises. */
  own(index: number, color: string | null, grow = 1): void {
    this.owners[index] = color;
    const [start, end] = this.parts[index];
    const { position, color: paint } = this.frames.geometry.attributes as Record<string, THREE.BufferAttribute>;
    const tile = this.tiles[index];
    const plain = tile.kind === 'place' ? mixed(CITIES[tile.city].color, INK, 0.62) : tile.kind === 'gate' ? '#f7a81b' : CREAM;
    const tone = new THREE.Color(color ?? plain);
    const middle = this.track.road.tiles[index].y + TILE_TOP;
    for (let i = start; i < end; i += 1) {
      const top = this.flat[i * 3 + 1] > middle - 0.06;
      position.setY(i, this.flat[i * 3 + 1] + (color && top ? 0.09 * grow : 0));
      paint.setXYZ(i, tone.r, tone.g, tone.b);
    }
    position.needsUpdate = paint.needsUpdate = true;
  }

  /** Mixes the frame towards white, for a flash on one tile. */
  flash(index: number, k: number): void {
    const [start, end] = this.parts[index];
    const paint = this.frames.geometry.getAttribute('color') as THREE.BufferAttribute;
    const tile = this.tiles[index];
    const tone = new THREE.Color(this.owners[index] ?? (tile.kind === 'place' ? mixed(CITIES[tile.city].color, INK, 0.62) : '#f7a81b')).lerp(new THREE.Color('#fffbe8'), k);
    for (let i = start; i < end; i += 1) paint.setXYZ(i, tone.r, tone.g, tone.b);
    paint.needsUpdate = true;
  }

  /** Changes between paintings and big names, tile by tile. */
  setLook(look: TileLook): void {
    if (look === this.look) return;
    this.look = look;
    this.collect();
    this.art.forEach((_, index) => this.stale.add(index));
  }

  private collect(): void {
    if (this.look !== 'art' || this.stop) return;
    const at = new Map(this.tiles.flatMap((tile, index) => (tile.kind === 'place' ? [[tile.place, index] as const] : [])));
    this.stop = fetchPaintings([...at.keys()], (place, image) => this.arrived.push([at.get(place)!, image]));
  }

  /** Call once a frame. Does at most one small piece of work, so the game never stutters. */
  update(renderer: THREE.WebGLRenderer): void {
    if (this.whole) {
      this.whole = false;
      return;
    }
    const next = this.arrived.shift();
    if (next) {
      const [index, image] = next;
      const { box, top } = this.ribbonOf(index);
      const pixels = pixelsOf(image, Math.min(1024, this.cover(box, top) * ART[0] * this.fine));
      if (!pixels) return;
      this.art.set(index, pixels);
      this.stale.add(index);
      return;
    }
    const [index] = this.stale;
    if (index === undefined) return;
    this.stale.delete(index);
    this.draw(index);
    const { width, height } = this.patch.image as HTMLCanvasElement;
    renderer.copyTextureToTexture(this.patch, this.sheet, null, new THREE.Vector2((index % COLS) * width, (ROWS - 1 - Math.floor(index / COLS)) * height));
  }

  /** Draws every face so its words are level for a camera turned by `yaw`. */
  paint(yaw: number): void {
    this.yaw = yaw;
    this.ribbons.clear();
    this.stale.clear();
    this.tiles.forEach((_, index) => this.draw(index));
    this.sheet.needsUpdate = this.whole = true;
  }

  private draw(index: number): void {
    const patch = this.patch.image as HTMLCanvasElement;
    const c = patch.getContext('2d')!;
    const tile = this.tiles[index];
    c.setTransform(patch.width / this.cell[0], 0, 0, patch.height / this.cell[1], patch.width / 2, patch.height / 2);
    const { outline } = this.track.shapes[index];
    const level = this.track.road.tiles[index].heading - this.yaw;
    const art = this.look === 'art' && this.art.get(index);
    if (tile.kind !== 'place') this.picture(c, tile, outline, level);
    else if (art) this.painting(c, tile, art, index);
    else this.place(c, tile, outline, level);
    this.canvas.getContext('2d')!.drawImage(patch, (index % COLS) * patch.width, Math.floor(index / COLS) * patch.height);
  }

  private ribbonOf(index: number): Ribbon {
    const known = this.ribbons.get(index);
    if (known) return known;
    const place = placeById((this.tiles[index] as Extract<Tile, { kind: 'place' }>).place);
    const width = this.measure();
    const made = ribbon(
      { words: wordsOf(place.name.toUpperCase()), width: (words) => width(words) + 0.1, foot: [width(this.cost(place.id)) * 0.86 + 0.36, 1] },
      inset(this.track.shapes[index].outline, RIM + 0.11), this.track.road.tiles[index].heading - this.yaw,
    );
    this.ribbons.set(index, made);
    return made;
  }

  /** Board units per unit of the painting, so that the part above the ribbon is filled. */
  private cover([left, top, right]: Ribbon['box'], edge: number): number {
    return Math.max((right - left) / ART[0], (edge - top) / SEEN);
  }

  private painting(c: CanvasRenderingContext2D, tile: Extract<Tile, { kind: 'place' }>, art: HTMLCanvasElement, index: number): void {
    const { color } = CITIES[tile.city];
    const place = placeById(tile.place);
    const { lines, beside, size, tilt, at, top, box } = this.ribbonOf(index);
    const [wide, high] = this.cell;
    const scale = this.cover(box, top);
    const middle = (box[0] + box[2]) / 2;
    // Where the painting is taller than its window, two thirds of the loss is sky.
    const spare = scale * SEEN - (top - box[1]);
    const dark = tile.city === 'faisalabad';
    c.save();
    c.rotate(this.track.road.tiles[index].heading - this.yaw + tilt);
    c.imageSmoothingQuality = 'high';
    c.fillStyle = color;
    c.fillRect(-wide, -high, wide * 2, high * 2);
    c.drawImage(art, middle - (scale * ART[0]) / 2, box[1] - spare * 0.67, scale * ART[0], scale * ART[1]);
    // The ribbon: painted teeth like the edge of a truck, then the city colour.
    const line = mixed(color, INK, 0.62);
    const teeth = (drop: number, paint: string) => {
      c.fillStyle = paint;
      c.beginPath();
      c.moveTo(-wide, high);
      for (let x = -13; x <= 13; x += 1) c.lineTo(middle + x * 0.13, top - drop - (x % 2 ? 0.1 : 0));
      c.lineTo(wide, high);
      c.fill();
    };
    teeth(0.035, line);
    teeth(0, dark ? '#e5408b' : '#f7a81b');
    c.fillStyle = color;
    c.fillRect(-wide, top, wide * 2, high * 2);
    c.fillStyle = line;
    c.fillRect(-wide, top - 0.012, wide * 2, 0.03);
    c.translate(...at);
    c.scale(size / 100, size / 100);
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.lineJoin = 'round';
    const width = this.measure();
    const cost = this.cost(place.id);
    const tag = (width(cost) * 0.86 + 0.36) * 100;
    const rows = lines.length + (beside ? 0 : 1);
    const level = (row: number) => (row - (rows - 1) / 2) * LINE * 100;
    const pill = (x: number, y: number) => {
      c.fillStyle = CREAM;
      c.beginPath();
      c.roundRect(x, y - 39, tag, 78, 24);
      c.fill();
      this.font(c, 86);
      c.fillStyle = INK;
      c.fillText(cost, x + 18, y + 7);
    };
    lines.forEach((words, row) => {
      const long = width(words) * 100;
      const shared = beside && row === lines.length - 1;
      const x = -(long + (shared ? GAP * 100 + tag : 0)) / 2;
      this.font(c, 100);
      c.strokeStyle = dark ? '#ffe9b8' : line;
      c.lineWidth = 18;
      c.strokeText(words, x, level(row) + 7);
      c.fillStyle = dark ? INK : '#ffffff';
      c.fillText(words, x, level(row) + 7);
      if (shared) pill(x + long + GAP * 100, level(row));
    });
    if (!beside) pill(-tag / 2, level(rows - 1));
    c.restore();
    // A thin light line keeps the owner's frame apart from a busy painting.
    this.trace(c, inset(this.track.shapes[index].outline, RIM + 0.015));
    c.lineWidth = 0.05;
    c.strokeStyle = CREAM;
    c.stroke();
  }

  private trace(c: CanvasRenderingContext2D, shape: P2[]): void {
    c.beginPath();
    shape.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
  }

  private font(c: CanvasRenderingContext2D, size: number): void {
    c.font = `800 ${size}px ${FONT}`;
  }

  /** Width of a text for letters 1 high. Measured large, because tiny canvas fonts are rounded. */
  private measure(): (words: string) => number {
    const c = this.canvas.getContext('2d')!;
    return (words) => (this.font(c, 100), c.measureText(words).width / 100);
  }

  private place(c: CanvasRenderingContext2D, tile: Extract<Tile, { kind: 'place' }>, outline: P2[], level: number): void {
    const { color } = CITIES[tile.city];
    const place = placeById(tile.place);
    const [wide, high] = this.cell;
    c.fillStyle = color;
    c.fillRect(-wide, -high, wide * 2, high * 2);
    // A quiet pattern of the city's own figure.
    c.save();
    c.rotate(level);
    c.fillStyle = mixed(color, '#ffffff', 0.13);
    for (let y = -3; y <= 3; y += 1) {
      for (let x = -3; x <= 3; x += 1) {
        c.save();
        c.translate((x + (y % 2 ? 0.5 : 0)) * 0.86, y * 0.62);
        c.scale(0.2, 0.2);
        CITY_ART[tile.city](c);
        c.restore();
      }
    }
    c.restore();
    this.border(c, outline, mixed(color, INK, 0.5), CREAM);
    const dark = tile.city === 'faisalabad';
    this.words(c, place.name.toUpperCase(), inset(outline, RIM + 0.14), level, dark ? INK : '#ffffff', dark ? '#ffe9b8' : mixed(color, INK, 0.72), this.cost(place.id));
  }

  private picture(c: CanvasRenderingContext2D, tile: Exclude<Tile, { kind: 'place' }>, outline: P2[], level: number): void {
    const gate = tile.kind === 'gate';
    const art = gate ? null : SPECIAL_ART[tile.special];
    const color = art?.back ?? mixed(CITIES[tile.city].color, INK, 0.3);
    const [wide, high] = this.cell;
    c.fillStyle = color;
    c.fillRect(-wide, -high, wide * 2, high * 2);
    const middle = middleOf(outline);
    c.fillStyle = art?.ray ?? CITIES[tile.city].color;
    for (let i = 0; i < 12; i += 1) {
      c.beginPath();
      c.moveTo(...middle);
      c.arc(...middle, 5, (i * Math.PI) / 6, ((i + 0.5) * Math.PI) / 6);
      c.fill();
    }
    this.border(c, outline, mixed(color, INK, 0.5), gate ? '#f7a81b' : CREAM);
    const name = gate ? CITIES[tile.city as CityId].name : SPECIALS[tile.special].name;
    this.words(c, name.toUpperCase(), inset(outline, RIM + 0.14), level, art?.ink ?? CREAM, mixed(color, INK, 0.75), undefined, art?.draw);
  }

  /** Inside line and a row of small mirrors, as on painted trucks. */
  private border(c: CanvasRenderingContext2D, outline: P2[], line: string, mirror: string): void {
    this.trace(c, inset(outline, RIM + 0.06));
    c.lineWidth = 0.13;
    c.strokeStyle = line;
    c.stroke();
    const path = inset(outline, RIM + 0.06);
    let left = 0;
    c.fillStyle = mirror;
    path.forEach((from, i) => {
      const to = path[(i + 1) % path.length];
      const long = Math.hypot(to[0] - from[0], to[1] - from[1]);
      for (; left < long; left += 0.2) {
        c.beginPath();
        c.arc(from[0] + ((to[0] - from[0]) * left) / long, from[1] + ((to[1] - from[1]) * left) / long, 0.042, 0, 7);
        c.fill();
      }
      left -= long;
    });
  }

  private words(c: CanvasRenderingContext2D, text: string, room: P2[], level: number, fill: string, line: string, price?: string, draw?: (c: CanvasRenderingContext2D) => void): void {
    const width = this.measure();
    const block: Block = { words: wordsOf(text), width: (words) => width(words) + 0.1 };
    if (price) block.foot = [width(price) * 0.86 + 0.5, 1];
    if (draw) block.head = [2.8, 2.65];
    const { lines, size, tilt, at } = fit(block, room, level);
    c.save();
    c.translate(...at);
    c.rotate(level + tilt);
    c.scale(size / 100, size / 100);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineJoin = 'round';
    let y = (-((block.head?.[1] ?? 0) + lines.length * LINE + (block.foot?.[1] ?? 0)) / 2) * 100;
    if (draw) {
      c.save();
      c.translate(0, y + 130);
      c.scale(122, 122);
      draw(c);
      c.restore();
      y += 265;
    }
    this.font(c, 100);
    for (const words of lines) {
      const at = y + LINE * 50 + 7;
      c.strokeStyle = line;
      c.lineWidth = 20;
      c.strokeText(words, 0, at);
      c.fillStyle = fill;
      c.fillText(words, 0, at);
      y += LINE * 100;
    }
    if (price) {
      this.font(c, 86);
      const half = c.measureText(price).width / 2 + 18;
      c.fillStyle = CREAM;
      c.beginPath();
      c.roundRect(-half, y + 10, half * 2, 80, 26);
      c.fill();
      c.fillStyle = INK;
      c.fillText(price, 0, y + 56);
    }
    c.restore();
  }

  dispose(): void {
    this.gone = true;
    this.stop?.();
    this.arrived.length = 0;
    this.art.clear();
    this.patch.dispose();
    this.sheet.dispose();
    this.face.dispose();
    this.faces.geometry.dispose();
    this.frames.geometry.dispose();
    (this.frames.material as THREE.Material).dispose();
    this.canvas.width = this.canvas.height = 0;
    this.root.removeFromParent();
  }
}
