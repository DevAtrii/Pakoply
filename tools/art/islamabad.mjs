// Twelve Islamabad places, one file each in ./islamabad. Run: node tools/art/islamabad.mjs [part of a name]
import { readdirSync } from 'node:fs';

const wanted = process.argv[2] ?? '';
const folder = new URL('./islamabad/', import.meta.url);
for (const file of readdirSync(folder).filter((name) => name.endsWith('.mjs') && name.includes(wanted)).sort()) {
  const place = await import(new URL(file, folder).href);
  place.painting?.();
  place.joke?.();
}
