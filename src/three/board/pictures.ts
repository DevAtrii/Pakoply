import type { CityId, SpecialId } from '../../content/types';

/** Hand-drawn canvas pictures for the tiles. Each fills a box from -1 to 1. */
type Draw = (c: CanvasRenderingContext2D) => void;

const INK = '#1a1310';
const CREAM = '#fff3da';
const GOLD = '#f7a81b';
const RED = '#e4382b';
const GREEN = '#1fa35a';
const BLUE = '#2a5bd7';
const PINK = '#e5408b';

function shape(c: CanvasRenderingContext2D, fill: string, path: () => void, line = 0.09): void {
  c.beginPath();
  path();
  c.fillStyle = fill;
  c.fill();
  if (!line) return;
  c.lineWidth = line;
  c.strokeStyle = INK;
  c.lineJoin = 'round';
  c.stroke();
}
function stroke(c: CanvasRenderingContext2D, color: string, width: number, path: () => void): void {
  c.beginPath();
  path();
  c.lineWidth = width;
  c.strokeStyle = color;
  c.lineCap = c.lineJoin = 'round';
  c.stroke();
}

export const SPECIAL_ART: Record<SpecialId, { back: string; ray: string; ink: string; draw: Draw }> = {
  chai: {
    back: '#ff8a2a', ray: '#ffa94a', ink: CREAM,
    draw(c) {
      for (const x of [-0.42, 0, 0.42]) stroke(c, CREAM, 0.13, () => { c.moveTo(x, -0.52); c.bezierCurveTo(x - 0.24, -0.7, x + 0.24, -0.82, x, -1); });
      shape(c, CREAM, () => c.ellipse(-0.05, 0.86, 0.98, 0.16, 0, 0, 7));
      stroke(c, INK, 0.34, () => c.arc(0.62, 0.12, 0.27, -1.4, 1.5));
      stroke(c, RED, 0.17, () => c.arc(0.62, 0.12, 0.27, -1.4, 1.5));
      shape(c, RED, () => { c.moveTo(-0.78, -0.34); c.lineTo(0.66, -0.34); c.quadraticCurveTo(0.62, 0.72, 0.28, 0.82); c.lineTo(-0.4, 0.82); c.quadraticCurveTo(-0.74, 0.72, -0.78, -0.34); });
      shape(c, '#8a4a1e', () => c.ellipse(-0.06, -0.34, 0.72, 0.17, 0, 0, 7));
      for (let i = 0; i < 6; i += 1) shape(c, GOLD, () => c.arc(-0.06 + Math.cos(i * 1.05) * 0.2, 0.26 + Math.sin(i * 1.05) * 0.2, 0.13, 0, 7), 0);
      shape(c, CREAM, () => c.arc(-0.06, 0.26, 0.12, 0, 7), 0);
    },
  },
  naka: {
    back: '#1d3f8f', ray: '#2a56b8', ink: CREAM,
    draw(c) {
      for (const x of [-0.66, 0.66]) shape(c, '#c3ccd4', () => c.roundRect(x - 0.1, -0.1, 0.2, 1, 0.05));
      shape(c, CREAM, () => c.roundRect(-1, -0.22, 2, 0.5, 0.08));
      c.save();
      c.beginPath();
      c.roundRect(-0.96, -0.18, 1.92, 0.42, 0.05);
      c.clip();
      for (let i = -3; i < 4; i += 1) shape(c, RED, () => { c.moveTo(i * 0.5, 0.3); c.lineTo(i * 0.5 + 0.25, 0.3); c.lineTo(i * 0.5 + 0.55, -0.3); c.lineTo(i * 0.5 + 0.3, -0.3); }, 0);
      c.restore();
      shape(c, INK, () => c.roundRect(-0.46, -0.44, 0.92, 0.2, 0.05), 0);
      shape(c, RED, () => { c.arc(-0.22, -0.46, 0.24, Math.PI, 0); c.closePath(); });
      shape(c, '#3f8cff', () => { c.arc(0.24, -0.46, 0.24, Math.PI, 0); c.closePath(); });
      for (const [x, y] of [[-0.66, -0.78], [0, -1], [0.66, -0.78]]) stroke(c, GOLD, 0.11, () => { c.moveTo(x * 0.8, y * 0.92); c.lineTo(x * 1.08, y * 1.06); });
    },
  },
  loadshedding: {
    back: '#3a1c63', ray: '#4c2880', ink: '#ffe45c',
    draw(c) {
      shape(c, '#c3ccd4', () => c.roundRect(-0.27, 0.48, 0.54, 0.42, 0.08));
      shape(c, '#8f7fae', () => { c.moveTo(-0.27, 0.5); c.quadraticCurveTo(-0.3, 0.26, -0.5, 0.06); c.arc(0, -0.3, 0.66, 2.5, 0.64); c.quadraticCurveTo(0.3, 0.26, 0.27, 0.5); c.closePath(); });
      shape(c, '#ffe45c', () => { c.moveTo(0.16, -0.82); c.lineTo(-0.36, -0.14); c.lineTo(-0.02, -0.1); c.lineTo(-0.18, 0.4); c.lineTo(0.38, -0.36); c.lineTo(0.04, -0.4); c.closePath(); });
      stroke(c, INK, 0.3, () => { c.moveTo(-0.86, -0.86); c.lineTo(0.86, 0.72); });
      stroke(c, RED, 0.17, () => { c.moveTo(-0.86, -0.86); c.lineTo(0.86, 0.72); });
    },
  },
  rishta: {
    back: '#e5408b', ray: '#f2609f', ink: CREAM,
    draw(c) {
      shape(c, RED, () => { c.moveTo(0, 0.02); c.bezierCurveTo(-0.9, -0.5, -0.46, -1.16, 0, -0.72); c.bezierCurveTo(0.46, -1.16, 0.9, -0.5, 0, 0.02); });
      for (const [x, color] of [[-0.4, GOLD], [0.4, GREEN]] as const) {
        stroke(c, INK, 0.36, () => c.arc(x, 0.36, 0.44, 0, 7));
        stroke(c, color, 0.2, () => c.arc(x, 0.36, 0.44, 0, 7));
        for (let i = 0; i < 9; i += 1) shape(c, CREAM, () => c.arc(x + Math.cos(i * 0.7) * 0.44, 0.36 + Math.sin(i * 0.7) * 0.44, 0.06, 0, 7), 0);
      }
    },
  },
  committee: {
    back: '#0f8f7a', ray: '#17ab92', ink: CREAM,
    draw(c) {
      const slices = [RED, GOLD, BLUE, PINK, GREEN, CREAM, RED, GOLD];
      slices.forEach((color, i) => shape(c, color, () => { c.moveTo(0, 0.06); c.arc(0, 0.06, 0.86, (i * Math.PI) / 4, ((i + 1) * Math.PI) / 4); c.closePath(); }, 0.05));
      stroke(c, INK, 0.2, () => c.arc(0, 0.06, 0.88, 0, 7));
      stroke(c, GOLD, 0.1, () => c.arc(0, 0.06, 0.88, 0, 7));
      shape(c, CREAM, () => c.arc(0, 0.06, 0.36, 0, 7));
      c.fillStyle = INK;
      c.font = '800 0.42px "Baloo 2", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('Rs', 0, 0.1);
      shape(c, RED, () => { c.moveTo(-0.2, -1.04); c.lineTo(0.2, -1.04); c.lineTo(0, -0.62); c.closePath(); });
    },
  },
};

/** One quiet repeating figure per city, so districts can be told apart without reading. */
export const CITY_ART: Record<CityId, Draw> = {
  lahore(c) {
    stroke(c, c.fillStyle as string, 0.1, () => { c.moveTo(0, 0.5); c.quadraticCurveTo(0.5, 0.7, 0.2, 1); });
    c.beginPath(); c.moveTo(0, -0.9); c.lineTo(0.62, -0.1); c.lineTo(0, 0.55); c.lineTo(-0.62, -0.1); c.fill();
  },
  karachi(c) {
    for (const y of [-0.45, 0.05, 0.55]) stroke(c, c.fillStyle as string, 0.2, () => { c.moveTo(-1, y); c.quadraticCurveTo(-0.5, y - 0.5, 0, y); c.quadraticCurveTo(0.5, y + 0.5, 1, y); });
  },
  faisalabad(c) {
    for (const at of [-0.6, 0, 0.6]) { c.fillRect(-0.95, at - 0.13, 1.9, 0.26); c.fillRect(at - 0.13, -0.95, 0.26, 1.9); }
  },
  multan(c) {
    for (let i = 0; i < 8; i += 1) { c.rotate(Math.PI / 4); c.beginPath(); c.ellipse(0, -0.58, 0.19, 0.36, 0, 0, 7); c.fill(); }
    c.beginPath(); c.arc(0, 0, 0.18, 0, 7); c.fill();
  },
  islamabad(c) {
    for (const y of [-0.85, -0.35, 0.15]) { c.beginPath(); c.moveTo(0, y); c.lineTo(0.42 + y * 0.18 + 0.2, y + 0.62); c.lineTo(-0.62 - y * 0.18, y + 0.62); c.fill(); }
    c.fillRect(-0.11, 0.7, 0.22, 0.3);
  },
};
