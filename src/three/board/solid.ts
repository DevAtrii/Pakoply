import * as THREE from 'three';
import type { P3 } from '../../content/road';

/** Collects flat-shaded faces of many colours into one geometry, so a whole road is one draw. */
export class Solid {
  private spots: number[] = [];
  private colors: number[] = [];
  private paint = new THREE.Color();

  /** Corners go counter-clockwise when seen from outside. */
  quad(a: P3, b: P3, c: P3, d: P3, color: THREE.ColorRepresentation, shade = 1): void {
    this.tri(a, b, c, color, shade);
    this.tri(a, c, d, color, shade);
  }

  tri(a: P3, b: P3, c: P3, color: THREE.ColorRepresentation, shade = 1): void {
    this.paint.set(color).multiplyScalar(shade);
    this.spots.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i += 1) this.colors.push(this.paint.r, this.paint.g, this.paint.b);
  }

  /** Vertices so far. Lets a caller find its own part again later. */
  get count(): number {
    return this.spots.length / 3;
  }

  build(): THREE.BufferGeometry {
    const made = new THREE.BufferGeometry();
    made.setAttribute('position', new THREE.Float32BufferAttribute(this.spots, 3));
    made.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    made.computeVertexNormals();
    return made;
  }
}

/** Squashes a finished model into one or two meshes. Used for parked vehicles, which do not need moving parts. */
export function bake(root: THREE.Object3D): THREE.BufferGeometry {
  root.updateMatrixWorld(true);
  const back = root.matrixWorld.clone().invert();
  const spots: number[] = [];
  const colors: number[] = [];
  const point = new THREE.Vector3();
  const move = new THREE.Matrix4();
  const visit = (item: THREE.Object3D) => {
    if (!item.visible) return;
    if (item instanceof THREE.Mesh) {
      const shape = item.geometry.index ? item.geometry.toNonIndexed() : item.geometry;
      const spot = shape.getAttribute('position');
      const own = shape.getAttribute('color');
      const material = item.material as THREE.MeshStandardMaterial;
      move.multiplyMatrices(back, item.matrixWorld);
      for (let i = 0; i < spot.count; i += 1) {
        point.fromBufferAttribute(spot, i).applyMatrix4(move);
        spots.push(point.x, point.y, point.z);
        const [r, g, b] = own && material.vertexColors ? [own.getX(i), own.getY(i), own.getZ(i)] : [1, 1, 1];
        colors.push(r * material.color.r, g * material.color.g, b * material.color.b);
      }
      if (shape !== item.geometry) shape.dispose();
    }
    item.children.forEach(visit);
  };
  visit(root);
  const made = new THREE.BufferGeometry();
  made.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
  made.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  made.computeVertexNormals();
  return made;
}
