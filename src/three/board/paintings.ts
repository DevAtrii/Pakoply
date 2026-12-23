import { artOf } from '../../content/art';

/** The paintings are drawn for this size, and the board covers everything below `SEEN`. */
export const ART: [wide: number, high: number] = [240, 180];
export const SEEN = 135;

/**
 * Fetches the paintings of one game, two at a time so the page stays smooth. A painting that is missing or broken
 * is simply never handed over.
 */
export function fetchPaintings(places: string[], arrived: (place: string, image: HTMLImageElement) => void): () => void {
  const wait = [...places];
  let stopped = false;
  const next = async (): Promise<void> => {
    for (let place = wait.shift(); place && !stopped; place = wait.shift()) {
      const image = new Image();
      image.decoding = 'async';
      image.fetchPriority = 'low';
      image.src = artOf(place);
      const good = await image.decode().then(() => true, () => false);
      if (good && !stopped) arrived(place, image);
    }
  };
  void next();
  void next();
  return () => (stopped = true);
}

/** Turns a drawing into plain pixels once, so painting it into the sheet again costs nothing. */
export function pixelsOf(image: HTMLImageElement, wide: number): HTMLCanvasElement | null {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(wide);
  canvas.height = Math.round((wide * ART[1]) / ART[0]);
  const c = canvas.getContext('2d')!;
  try {
    c.drawImage(image, 0, 0, canvas.width, canvas.height);
    // A drawing the browser does not trust would make the whole sheet unusable, so ask before using it.
    return c.getImageData(canvas.width >> 1, canvas.height >> 1, 1, 1).data[3] ? canvas : null;
  } catch {
    return null;
  }
}
