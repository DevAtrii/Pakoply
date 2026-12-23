import type { Component } from 'svelte';
import type { GameView } from '../../engine/types';
import Aam from './Aam.svelte';
import Bandar from './Bandar.svelte';
import Busparty from './Busparty.svelte';
import Dhaga from './Dhaga.svelte';
import File from './File.svelte';
import Garmi from './Garmi.svelte';
import Ghanta from './Ghanta.svelte';
import Halwa from './Halwa.svelte';
import Jugat from './Jugat.svelte';
import Kashti from './Kashti.svelte';
import Lehar from './Lehar.svelte';
import Nihari from './Nihari.svelte';
import Patang from './Patang.svelte';
import Protocol from './Protocol.svelte';
import Smog from './Smog.svelte';
import Soor from './Soor.svelte';

export interface ShowProps {
  game: GameView;
  /** Who set it off. null when nobody did. */
  who: string | null;
}
interface Show {
  /** Some need nothing from the game, so what they take is settled in EggShow. */
  Show: Component<never>;
  /** Milliseconds. */
  long: number;
  /** The moment that tells the joke best, shown alone for reduced motion. */
  still: number;
}
/** One for each egg in src/content/eggs.ts. */
export const SHOWS: Record<string, Show> = {
  nihari: { Show: Nihari, long: 4700, still: 3300 },
  smog: { Show: Smog, long: 4900, still: 2480 },
  patang: { Show: Patang, long: 4700, still: 3700 },
  kashti: { Show: Kashti, long: 4900, still: 3700 },
  lehar: { Show: Lehar, long: 4800, still: 3200 },
  busparty: { Show: Busparty, long: 4900, still: 2200 },
  jugat: { Show: Jugat, long: 4900, still: 4200 },
  ghanta: { Show: Ghanta, long: 5000, still: 4200 },
  dhaga: { Show: Dhaga, long: 4700, still: 4100 },
  garmi: { Show: Garmi, long: 4800, still: 3500 },
  aam: { Show: Aam, long: 4700, still: 3700 },
  halwa: { Show: Halwa, long: 4800, still: 2700 },
  soor: { Show: Soor, long: 4800, still: 3500 },
  protocol: { Show: Protocol, long: 4900, still: 3700 },
  bandar: { Show: Bandar, long: 4800, still: 2300 },
  file: { Show: File, long: 4800, still: 4080 },
};
