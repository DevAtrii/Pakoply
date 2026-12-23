import * as THREE from 'three';
import type { MakeScenery } from '../contract';

const plain: MakeScenery = () => ({
  root: new THREE.Group(),
  look: {
    sky: '#0f2322', fog: { color: '#0f2322', near: 40, far: 110 },
    sun: { color: '#ffe2b0', power: 2.2, at: [8, 16, 6] }, ambient: { sky: '#bfe0ff', ground: '#4a3a2a', power: 1.1 },
    road: { surface: '#3a4648', edge: '#f7a81b', line: '#fff3da' },
  },
  touch: {},
  update: () => {},
  dispose: () => {},
});
/** Keyed by board id. */
export const faisalabad: Record<string, MakeScenery> = {
  'faisalabad-ghanta': plain,
  'faisalabad-mill': plain,
  'faisalabad-kapra': plain,
};
