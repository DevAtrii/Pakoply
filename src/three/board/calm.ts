import * as THREE from 'three';
import type { Clarity } from '../../content/art';

/**
 * Quietens the scenery, so the road is the first thing anyone sees.
 * Flat ground loses most of its pattern and moves towards one tone. Things standing on it only fade a little.
 */

/** The tone each board's ground settles on: lighter or darker than the road, never the same. */
const TONES: Record<string, string> = {
  'lahore-gali': '#f0bd97', 'lahore-nehar': '#b9dc8c', 'lahore-foodstreet': '#3b2a74',
  'karachi-sahil': '#fbe6b4', 'karachi-adda': '#c9cfe0', 'karachi-barish': '#5a4cc0',
  'faisalabad-ghanta': '#f4dfb8', 'faisalabad-mill': '#cfd6e6', 'faisalabad-kapra': '#f6e9dc',
  'multan-mitti': '#f7efe0', 'multan-bagh': '#bcd98a', 'multan-qila': '#f3bf82',
  'islamabad-margalla': '#a9d18c', 'islamabad-sector': '#b4e07c', 'islamabad-dam': '#f0c9a8',
};
/** Boards where blue ground is water. It keeps its own colour, or the sea would look like wet sand. */
const WATER = new Set(['multan-mitti', 'multan-bagh', 'lahore-nehar', 'karachi-sahil', 'karachi-barish', 'islamabad-sector', 'islamabad-dam', 'islamabad-margalla']);
/** How far the ground goes towards its tone, and how much colour everything loses. */
const LEVELS: Record<Clarity, [ground: number, fade: number]> = { bright: [0.12, 0], calm: [0.58, 0.16], clear: [0.88, 0.52] };

/** What one material's shader reads. The same material can stand on several boards, or come back when a board is opened again. */
interface Dials {
  calmTone: { value: THREE.Color };
  calmAmount: { value: THREE.Vector2 };
  /** 1 where blue ground is water. */
  calmWater: { value: number };
}
/** Materials that already know how to be calm. Teaching one twice would break its shader. */
const taught = new WeakMap<THREE.Material, Dials>();

function teach(material: THREE.Material): Dials {
  const known = taught.get(material);
  if (known) return known;
  const dials: Dials = { calmTone: { value: new THREE.Color() }, calmAmount: { value: new THREE.Vector2() }, calmWater: { value: 0 } };
  taught.set(material, dials);
  const before = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.onBeforeCompile = function (shader, renderer) {
    before.call(this, shader, renderer);
    Object.assign(shader.uniforms, dials);
    shader.fragmentShader = `uniform vec3 calmTone;\nuniform vec2 calmAmount;\nuniform float calmWater;\n${shader.fragmentShader}`.replace(
      '#include <dithering_fragment>',
      `#include <dithering_fragment>
      {
        float high = cameraPosition.y - dot(viewMatrix[1].xyz, vViewPosition);
        float flatness = smoothstep(0.75, 0.97, abs(dot(normalize(normal), viewMatrix[1].xyz))) * (1.0 - smoothstep(0.12, 0.4, abs(high)));
        float grey = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        float lit = clamp(grey / max(0.001, dot(calmTone, vec3(0.299, 0.587, 0.114))), 0.72, 1.12);
        float dry = 1.0 - calmWater * smoothstep(0.04, 0.2, gl_FragColor.b - gl_FragColor.r);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(grey), calmAmount.y);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, calmTone * mix(1.0, lit, 0.45), flatness * calmAmount.x * dry);
      }`,
    );
  };
  material.customProgramCacheKey = () => `${key} calm`;
  material.needsUpdate = true;
  return dials;
}

/** Returns a switch, so the level can change in the middle of a game without building anything again. */
export function calm(root: THREE.Object3D, board: string): (level: Clarity) => void {
  const tone = new THREE.Color(TONES[board] ?? '#e8dcc8').convertLinearToSRGB();
  const all = new Set<Dials>();
  root.traverse((item) => {
    if (!(item instanceof THREE.Mesh)) return;
    for (const material of [item.material].flat() as THREE.Material[]) {
      if (material instanceof THREE.ShaderMaterial || material instanceof THREE.MeshDepthMaterial) continue;
      // Basic materials carry no surface direction. They are lamps and signs, which should stay bright.
      if (material instanceof THREE.MeshBasicMaterial) continue;
      const dials = teach(material);
      dials.calmTone.value.copy(tone);
      dials.calmWater.value = WATER.has(board) ? 1 : 0;
      all.add(dials);
    }
  });
  return (level) => all.forEach((dials) => dials.calmAmount.value.set(...LEVELS[level]));
}
