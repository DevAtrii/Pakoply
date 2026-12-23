import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { calm } from '../../src/three/board/calm';

describe('calm scenery', () => {
  it('teaches a material once, even when its board is opened again', () => {
    const material = new THREE.MeshLambertMaterial();
    const scene = () => new THREE.Group().add(new THREE.Mesh(new THREE.PlaneGeometry(), material));
    const first = calm(scene(), 'islamabad-dam');
    const second = calm(scene(), 'lahore-gali');

    const shader = { uniforms: {}, vertexShader: '', fragmentShader: 'void main() {\n#include <dithering_fragment>\n}' } as unknown as Parameters<THREE.Material['onBeforeCompile']>[0];
    material.onBeforeCompile(shader, null as unknown as THREE.WebGLRenderer);
    expect(shader.fragmentShader.match(/uniform vec3 calmTone/g)).toHaveLength(1);
    // Both switches turn the same dial, and the newest board decides the colour.
    const { calmAmount, calmWater } = shader.uniforms as Record<string, { value: any }>;
    first('clear');
    expect(calmAmount.value.x).toBeCloseTo(0.88);
    second('bright');
    expect(calmAmount.value.x).toBeCloseTo(0.12);
    expect(calmWater.value).toBe(0);
  });
});
