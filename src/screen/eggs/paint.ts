/** Paint shared by all the characters: base, shadow, highlight. */
export type Tone = readonly [base: string, dark: string, light: string];
export const INK = '#14110f';
export const SKIN = {
  fair: ['#e9b384', '#c98b5a', '#f9d3ab'],
  tan: ['#d9955c', '#b06c39', '#f0b983'],
  deep: ['#b06f3f', '#854b25', '#cf9160'],
  sick: ['#b3c274', '#86994b', '#d3df9a'],
} as const satisfies Record<string, Tone>;
export const PAINT = {
  red: ['#e4382b', '#a8211a', '#ff7059'],
  gold: ['#f7a81b', '#c67a08', '#ffd166'],
  green: ['#1fa35a', '#11713c', '#5ad08c'],
  blue: ['#2a5bd7', '#1a3a97', '#6d95ff'],
  pink: ['#e5408b', '#a9235f', '#ff86ba'],
  teal: ['#17a3b8', '#0c6f80', '#66d6e4'],
  cream: ['#fff3da', '#dcc49a', '#ffffff'],
  white: ['#fdfbf4', '#cfd2dc', '#ffffff'],
  grey: ['#8b929c', '#5d646f', '#b9c0ca'],
  coal: ['#38322f', '#1f1a18', '#5f5650'],
  wood: ['#a9673a', '#74421f', '#d09258'],
  steel: ['#c8d0d8', '#8a96a6', '#f4f8fb'],
} as const satisfies Record<string, Tone>;
/** A player's colour with its shadow and highlight. */
export const toneOf = (color: string): Tone => [color, `color-mix(in srgb, ${color} 62%, #14110f)`, `color-mix(in srgb, ${color} 60%, #fff)`];
