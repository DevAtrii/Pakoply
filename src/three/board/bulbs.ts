import * as THREE from 'three';
import { TILE_COUNT } from '../../content/road';
import { KERB_WIDTH, type Track } from './shape';
import { glowSheet } from './sparks';

const COLORS = ['#ffcf6b', '#ff7aa8', '#7fe39a', '#8fd0ff'];

/** Painted bulbs along both kerbs. They glow at night and take over when the lights go out. */
export class Bulbs {
  readonly root = new THREE.Group();
  readonly glow = glowSheet();
  private balls: THREE.InstancedMesh;
  private posts: THREE.InstancedMesh;
  private halos: THREE.Points;
  private shine: THREE.PointsMaterial;

  constructor(track: Track, low: boolean) {
    const spots: THREE.Vector3[] = [];
    for (let i = 0; i < TILE_COUNT * (low ? 1 : 2); i += 1) {
      const lap = (i + (low ? 0.5 : 0)) / (TILE_COUNT * (low ? 1 : 2)) + (low ? 0 : 0.25 / TILE_COUNT);
      for (const side of [1, -1]) {
        const [x, y, z] = track.beside(lap, side * (track.road.half + KERB_WIDTH / 2));
        spots.push(new THREE.Vector3(x, y + 0.42, z));
      }
    }
    this.balls = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.095, 1), new THREE.MeshBasicMaterial(), spots.length);
    this.posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.04, 0.2, 5).translate(0, -0.12, 0), new THREE.MeshStandardMaterial({ color: '#2b2320', flatShading: true }), spots.length);
    const pose = new THREE.Matrix4();
    const paint = new THREE.Color();
    const tints: number[] = [];
    spots.forEach((spot, i) => {
      pose.setPosition(spot);
      paint.set(COLORS[Math.floor(i / 2) % COLORS.length]);
      this.balls.setMatrixAt(i, pose);
      this.posts.setMatrixAt(i, pose);
      this.balls.setColorAt(i, paint);
      tints.push(paint.r, paint.g, paint.b);
    });
    const halo = new THREE.BufferGeometry().setFromPoints(spots);
    halo.setAttribute('color', new THREE.Float32BufferAttribute(tints, 3));
    this.shine = new THREE.PointsMaterial({ map: this.glow, size: 2.2, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.halos = new THREE.Points(halo, this.shine);
    this.root.add(this.balls, this.posts, this.halos);
  }

  /** @param power 0 is daylight, 1 is a full glow. */
  update(t: number, power: number): void {
    this.halos.visible = power > 0.02;
    this.shine.opacity = power * (0.9 + 0.1 * Math.sin(t * 2.2));
  }

  dispose(): void {
    for (const mesh of [this.balls, this.posts]) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      mesh.dispose();
    }
    this.halos.geometry.dispose();
    this.shine.dispose();
    this.glow.dispose();
    this.root.removeFromParent();
  }
}
