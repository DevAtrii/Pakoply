import * as THREE from 'three';

type Kind = 'coin' | 'puff' | 'confetti';
interface Bit {
  spot: THREE.Vector3;
  push: THREE.Vector3;
  size: number;
  age: number;
  long: number;
  spin: number;
  /** Set for coins that fly to someone. */
  path?: { from: THREE.Vector3; to: THREE.Vector3; high: number; wait: number };
}
const PARTY = ['#f7a81b', '#e4382b', '#1fa35a', '#2a5bd7', '#e5408b', '#fff3da'];

/** Coins, dust and paper bits. One instanced mesh each, so a burst costs one draw. */
export class Sparks {
  readonly root = new THREE.Group();
  private kinds: Record<Kind, { mesh: THREE.InstancedMesh; bits: (Bit | null)[]; next: number }>;
  private pose = new THREE.Object3D();
  private paint = new THREE.Color();

  constructor(low: boolean) {
    const make = (shape: THREE.BufferGeometry, material: THREE.Material, count: number) => {
      const mesh = new THREE.InstancedMesh(shape, material, count);
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.pose.scale.setScalar(0);
      this.pose.updateMatrix();
      for (let i = 0; i < count; i += 1) {
        mesh.setMatrixAt(i, this.pose.matrix);
        mesh.setColorAt(i, this.paint.set('#ffffff'));
      }
      mesh.visible = false;
      this.root.add(mesh);
      return { mesh, bits: Array.from({ length: count }, () => null as Bit | null), next: 0 };
    };
    this.kinds = {
      coin: make(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 10), new THREE.MeshStandardMaterial({ color: '#ffc93c', emissive: '#c9780a', emissiveIntensity: 0.5, flatShading: true, roughness: 0.35 }), low ? 24 : 44),
      puff: make(new THREE.IcosahedronGeometry(0.2, 0), new THREE.MeshStandardMaterial({ flatShading: true, roughness: 1 }), low ? 24 : 56),
      confetti: make(new THREE.PlaneGeometry(0.17, 0.11), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), low ? 36 : 90),
    };
  }

  private add(kind: Kind, bit: Omit<Bit, 'age'>, color: string): void {
    const pool = this.kinds[kind];
    pool.bits[pool.next] = { ...bit, age: 0 };
    pool.mesh.setColorAt(pool.next, this.paint.set(color));
    pool.mesh.instanceColor!.needsUpdate = true;
    pool.mesh.visible = true;
    pool.next = (pool.next + 1) % pool.bits.length;
  }

  puff(at: THREE.Vector3, count = 5, color = '#f3dfb8', wide = 1): void {
    for (let i = 0; i < count; i += 1) {
      const turn = (i / count) * Math.PI * 2 + Math.random();
      this.add('puff', {
        spot: at.clone(), push: new THREE.Vector3(Math.cos(turn) * 1.7 * wide, 0.7 + Math.random() * 0.8, Math.sin(turn) * 1.7 * wide),
        size: (0.7 + Math.random() * 0.7) * Math.sqrt(wide), long: 0.55 + Math.random() * 0.25, spin: 2,
      }, color);
    }
  }

  confetti(at: THREE.Vector3, count = 26, colors: string[] = PARTY): void {
    for (let i = 0; i < count; i += 1) {
      const turn = Math.random() * Math.PI * 2;
      const out = 1 + Math.random() * 2.6;
      this.add('confetti', {
        spot: at.clone(), push: new THREE.Vector3(Math.cos(turn) * out, 4.5 + Math.random() * 4, Math.sin(turn) * out),
        size: 0.8 + Math.random() * 0.9, long: 1.3 + Math.random() * 0.7, spin: 6 + Math.random() * 8,
      }, colors[i % colors.length]);
    }
  }

  /** Coins that jump out of `from` and drop into `to` one after another. */
  coins(from: THREE.Vector3, to: THREE.Vector3, count: number, size = 1): void {
    for (let i = 0; i < count; i += 1) {
      this.add('coin', {
        spot: from.clone(), push: new THREE.Vector3(), size, long: 0.62, spin: 9 + Math.random() * 8,
        path: {
          from: from.clone(), to: to.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.7, 0, (Math.random() - 0.5) * 0.7)),
          high: 1.6 + from.distanceTo(to) * 0.18 + Math.random() * 1.1, wait: (i / count) * 0.65,
        },
      }, '#ffffff');
    }
  }

  update(dt: number): void {
    for (const [kind, pool] of Object.entries(this.kinds) as [Kind, (typeof this.kinds)[Kind]][]) {
      if (!pool.mesh.visible) continue;
      let any = false;
      pool.bits.forEach((bit, i) => {
        if (!bit) return;
        bit.age += dt;
        const wait = bit.path?.wait ?? 0;
        const k = (bit.age - wait) / bit.long;
        any = true;
        this.pose.scale.setScalar(0);
        if (k >= 1) pool.bits[i] = null;
        else if (k > 0) {
          if (bit.path) {
            bit.spot.lerpVectors(bit.path.from, bit.path.to, k);
            bit.spot.y += Math.sin(Math.PI * k) * bit.path.high;
          } else {
            bit.push.y -= dt * (kind === 'confetti' ? 9 : 1.4);
            bit.push.multiplyScalar(1 - Math.min(0.9, dt * (kind === 'confetti' ? 1.4 : 3)));
            bit.spot.addScaledVector(bit.push, dt);
          }
          const size = kind === 'puff' ? Math.sin(Math.PI * Math.min(1, k * 0.85 + 0.15)) : Math.min(1, (1 - k) * 5);
          this.pose.scale.setScalar(bit.size * size);
        }
        this.pose.position.copy(bit.spot);
        this.pose.rotation.set(bit.age * bit.spin, i, bit.age * bit.spin * 0.6);
        this.pose.updateMatrix();
        pool.mesh.setMatrixAt(i, this.pose.matrix);
      });
      pool.mesh.instanceMatrix.needsUpdate = true;
      pool.mesh.visible = any;
    }
  }

  dispose(): void {
    for (const { mesh } of Object.values(this.kinds)) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      mesh.dispose();
    }
    this.root.removeFromParent();
  }
}

/** A soft round light, used for bulbs, lamps and headlights in the dark. */
export function glowSheet(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const c = canvas.getContext('2d')!;
  const fade = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, alpha] of [[0, 1], [0.12, 0.75], [0.35, 0.22], [1, 0]]) fade.addColorStop(at, `rgba(255,255,255,${alpha})`);
  c.fillStyle = fade;
  c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}
