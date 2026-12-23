// ?one=<file>&w=1200 shows a single file; ?only=lahore a single city; ?egg shows the jokes instead.
import { PLACES } from '../../src/content/places';

const query = new URLSearchParams(location.search);
const main = document.querySelector('main')!;
const url = (name: string): string => `/art/${name}.svg?${Date.now()}`;
const one = query.get('one');
const mine = [...PLACES.filter((p) => p.city === 'lahore' || p.city === 'karachi'), ...PLACES.filter((p) => p.city === 'faisalabad').slice(0, 6)];
const shown = mine.filter((p) => !query.get('only') || p.id.startsWith(query.get('only')!));

function picture(name: string, width: number, cls = ''): HTMLElement {
  const box = document.createElement('figure');
  const img = new Image(width);
  img.className = cls;
  img.onerror = () => box.remove();
  img.src = url(name);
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
  row('', 600);
}
