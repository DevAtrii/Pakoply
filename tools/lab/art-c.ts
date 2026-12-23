// The eleven Karachi places next to Sea View. ?egg plays the jokes, ?end shows their last frame, ?one=<file>&w=1200 shows a single file.
import { CAPTIONS } from '../../src/content/captions/karachi-b';
import { PLACES } from '../../src/content/places';

const query = new URLSearchParams(location.search);
const main = document.querySelector('main')!;
const now = Date.now();
const one = query.get('one');
const mine = PLACES.filter((p) => p.id in CAPTIONS);

function picture(name: string, width: number, cls = '', label = '', view = ''): HTMLElement {
  const box = document.createElement('figure');
  const img = new Image(width);
  img.className = cls;
  img.src = `/art/${name}.svg?${now}${view && `#${view}`}`;
  box.append(img, label);
  return box;
}
function row(make: (id: string) => HTMLElement): void {
  const section = document.createElement('section');
  section.append(...mine.map((p) => make(p.id)));
  main.append(section);
}
if (one) {
  document.body.style.padding = '0';
  main.append(picture(one, Number(query.get('w') ?? 1200)));
} else if (query.has('egg') || query.has('end')) row((id) => picture(`${id}-egg`, 600, '', `${id}: ${CAPTIONS[id]}`, query.has('end') ? `${id}-still` : ''));
else {
  row((id) => picture(id, 110, 'tile'));
  row((id) => picture(id, 110, 'cut'));
  row((id) => picture(id, 600, '', id));
}
