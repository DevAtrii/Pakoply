import { jokeOf } from '../content/art';

/** The moving paintings that were asked for. Kept in memory, so each one starts at once and can start again. */
const files = new Map<string, Promise<Blob>>();

/** Loads the moving painting of a place. Ask early: it has to start together with its moment. */
export function wantJoke(place: string): Promise<Blob> {
  const known = files.get(place);
  if (known) return known;
  const file = fetch(jokeOf(place)).then(async (answer) => {
    if (!answer.ok) throw new Error(`No moving painting for ${place}`);
    return new Blob([await answer.arrayBuffer()], { type: 'image/svg+xml' });
  });
  files.set(place, file);
  file.catch(() => files.delete(place));
  return file;
}
