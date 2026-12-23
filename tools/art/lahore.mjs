// Paints the twelve Lahore places and their jokes: node tools/art/lahore.mjs [part of a name]
import { Sheet, save } from './kit-a.mjs';
import anarkali from './lahore/anarkali.mjs';
import defence from './lahore/defence.mjs';
import ichhra from './lahore/ichhra.mjs';
import jalo from './lahore/jalo.mjs';
import lakshmi from './lahore/lakshmi.mjs';
import liberty from './lahore/liberty.mjs';
import mall from './lahore/mall.mjs';
import park from './lahore/park.mjs';
import qila from './lahore/qila.mjs';
import shalimar from './lahore/shalimar.mjs';
import stadium from './lahore/stadium.mjs';
import zoo from './lahore/zoo.mjs';

const PLACES = {
  'lahore-anarkali-bazaar': anarkali,
  'lahore-ichhra-bazaar': ichhra,
  'lahore-lakshmi-chowk': lakshmi,
  'lahore-nawaz-sharif-park': park,
  'lahore-liberty-market': liberty,
  'lahore-jalo-park': jalo,
  'lahore-shalimar-bagh': shalimar,
  'lahore-lahore-chidiya-ghar': zoo,
  'lahore-shahi-qila': qila,
  'lahore-gaddafi-stadium': stadium,
  'lahore-packages-mall': mall,
  'lahore-defence': defence,
};
const wanted = process.argv[2] ?? '';
for (const [id, draw] of Object.entries(PLACES)) {
  if (!id.includes(wanted)) continue;
  save(id, draw(new Sheet(id), false));
  save(`${id}-egg`, draw(new Sheet(`${id}-egg`), true));
}
