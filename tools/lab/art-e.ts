// ?only=haram,bohar picks places; ?one shows them 1200 px wide; ?small only the 110 px rows; ?egg shows the jokes, &still their last frame;
// ?at=400,1300,3000 freezes a joke at those moments, &w=600 sets the width.
import { PLACES } from '../../src/content/places';

const query = new URLSearchParams(location.search);
const main = document.querySelector('main')!;
const only = (query.get('only') ?? '').split(',');
const shown = PLACES.filter((p) => p.city === 'multan' && !p.id.includes('hussain') && only.some((word) => p.id.includes(word)));
const width = Number(query.get('w') ?? 600);

function picture(name: string, size: number, cls = ''): HTMLElement {
  const box = document.createElement('figure');
  const img = new Image(size);
  box.className = cls;
  img.onerror = () => box.remove();
  img.src = `/art/${name}.svg?${Date.now()}${query.has('still') ? `#${name.replace(/-egg$/, '')}-still` : ''}`;
  box.append(img);
  return box;
}
function row(suffix: string, size: number, cls = ''): void {
  const section = document.createElement('section');
  section.append(...shown.map((p) => picture(p.id + suffix, size, cls)));
  main.append(section);
}
/** One joke, stopped at several moments. The file goes into the page itself, or its clock could not be held. */
async function frames(id: string, moments: number[]): Promise<void> {
  const reply = await fetch(`/art/${id}-egg.svg?${Date.now()}`);
  const text = await reply.text();
  if (!text.startsWith('<svg')) return;
  const section = document.createElement('section');
  main.append(section);
  for (const moment of moments) {
    const box = document.createElement('figure');
    box.innerHTML = text.replace('<svg ', `<svg width="${width}" height="${width * 0.75}" `);
    section.append(box);
    for (const animation of box.getAnimations({ subtree: true })) {
      animation.pause();
      animation.currentTime = moment;
    }
  }
}
const moments = query.get('at');
if (moments) for (const p of shown) await frames(p.id, moments.split(',').map(Number));
else if (query.has('one')) row(query.has('egg') ? '-egg' : '', 1200);
else if (query.has('egg')) row('-egg', width);
else {
  row('', 110);
  row('', 110, 'cut');
  if (!query.has('small')) row('', width);
}
