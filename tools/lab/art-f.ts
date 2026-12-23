// ?one=<file>&w=1200 shows a single file; ?only=gatwala one place; ?egg shows the jokes; ?small only the 110 px rows; &still the last frame.
import { PLACES } from '../../src/content/places';

const query = new URLSearchParams(location.search);
const main = document.querySelector('main')!;
const only = query.get('only') ?? '';
const mine = ['gatwala-park', 'jinnah-garden', 'd-ground', 'kohinoor-city', 'iqbal-stadium'].map((q) => `faisalabad-${q}`);
const shown = PLACES.filter((p) => mine.includes(p.id) && p.id.includes(only));
const one = query.get('one');

function picture(name: string, width: number, cls = ''): HTMLElement {
  const box = document.createElement('figure');
  const img = new Image(width);
  box.className = cls === 'cut' ? cls : '';
  img.className = cls === 'cut' ? 'tile' : cls;
  img.onerror = () => box.remove();
  img.src = `/art/${name}.svg?${Date.now()}${query.has('still') ? `#${name.replace(/-egg$/, '')}-still` : ''}`;
  box.append(img, cls || one ? '' : name);
  return box;
}
function row(suffix: string, width: number, cls = ''): void {
  const section = document.createElement('section');
  section.append(...shown.map((p) => picture(p.id + suffix, width, cls)));
  main.append(section);
}
if (one) {
  document.body.style.padding = '0';
  main.append(picture(one, Number(query.get('w') ?? 1200)));
} else if (query.has('egg')) row('-egg', 600);
else {
  row('', 110, 'tile');
  row('', 110, 'cut');
  if (!query.has('small')) row('', 600);
}
