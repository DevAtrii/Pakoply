import { artOf } from '../../content/art';

/** Paintings that are loaded and ready to show. One that is missing never gets in here, so its drawn deed stays. */
const ready = $state<Record<string, boolean>>({});
const asked = new Set<string>();

/** Loads a painting ahead of time. A failed one is tried again when its place next comes up. */
export function wantPainting(place: string): void {
  if (asked.has(place)) return;
  asked.add(place);
  const image = new Image();
  image.onload = () => (ready[place] = true);
  image.onerror = () => asked.delete(place);
  image.src = artOf(place);
}
/** The address of a painting that is ready, or null. */
export const paintingOf = (place: string): string | null => (ready[place] ? artOf(place) : null);
export function dropPainting(place: string): void {
  ready[place] = false;
  asked.delete(place);
}
