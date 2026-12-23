/** Names of the drawings in Art.svelte. */
export const ART = [
  'yes', 'no', 'back', 'notes', 'wallet', 'dice', 'phone', 'road', 'swap', 'gate', 'card', 'paper', 'wait', 'free', 'fine',
  'chai', 'naka', 'loadshedding', 'rishta', 'committee', 'stamp', 'build', 'sell', 'qabza', 'trade', 'shake', 'boli', 'crowd', 'clock', 'crown',
  'broke', 'think', 'eye', 'up', 'hand', 'board', 'pause', 'tamatar', 'phool', 'taali', 'chappal',
  'lahore', 'karachi', 'faisalabad', 'multan', 'islamabad',
] as const;
export type ArtId = (typeof ART)[number];
