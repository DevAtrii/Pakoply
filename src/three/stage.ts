import * as THREE from 'three';
import { Engine } from '../audio/engine';
import { VEHICLES, type VehicleId } from '../content/vehicles';
import { addLights, disposeVehicle, makeVehicle, type Vehicle3D } from './vehicles';

function camera(aspect: number): THREE.PerspectiveCamera {
  const eye = new THREE.PerspectiveCamera(26, aspect, 0.1, 100);
  eye.position.set(3.1, 2.6, 5.2);
  eye.lookAt(0, 0.68, 0);
  return eye;
}

/** Still pictures of all 12 models from one short-lived renderer, for pickers and lists. */
export function renderThumbs(size = 176): Record<VehicleId, string> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(size, size, false);
  const scene = new THREE.Scene();
  addLights(scene);
  const eye = camera(1);
  const pictures = {} as Record<VehicleId, string>;
  for (const { id } of VEHICLES) {
    const vehicle = makeVehicle(id);
    scene.add(vehicle.root);
    renderer.render(scene, eye);
    pictures[id] = renderer.domElement.toDataURL('image/png');
    disposeVehicle(vehicle);
  }
  renderer.dispose();
  renderer.forceContextLoss();
  return pictures;
}

/** One live, moving model. Tap or swap it to make it drive. */
export class Showroom {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private eye = camera(1);
  private vehicle: Vehicle3D | null = null;
  private engine: Engine | null = null;
  private go = 0;
  private loud = 0;
  private until = 0;
  private last = 0;
  driving = false;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    addLights(this.scene);
    this.renderer.setAnimationLoop((ms) => this.frame(ms / 1000));
  }

  show(id: VehicleId): void {
    if (this.vehicle) disposeVehicle(this.vehicle);
    this.engine?.stop();
    this.vehicle = makeVehicle(id);
    this.engine = new Engine(id);
    this.scene.add(this.vehicle.root);
    this.rev();
  }

  rev(): void {
    this.until = performance.now() / 1000 + 2.4;
  }

  stop(): void {
    this.renderer.setAnimationLoop(null);
    this.engine?.stop();
    if (this.vehicle) disposeVehicle(this.vehicle);
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }

  private frame(now: number): void {
    const dt = Math.min(0.05, now - this.last);
    this.last = now;
    const canvas = this.renderer.domElement;
    const { clientWidth: width, clientHeight: height } = canvas;
    const ratio = this.renderer.getPixelRatio();
    if (width && (canvas.width !== Math.floor(width * ratio) || canvas.height !== Math.floor(height * ratio))) {
      this.renderer.setSize(width, height, false);
      this.eye.aspect = width / height;
      this.eye.updateProjectionMatrix();
    }
    this.go += ((this.driving || now < this.until ? 1 : 0) - this.go) * Math.min(1, dt * 6);
    this.vehicle?.update(now, this.go < 0.01 ? 0 : this.go, dt);
    // A waiting player's vehicle keeps moving, but the noise stops after each rev.
    this.loud += ((now < this.until ? 1 : 0) - this.loud) * Math.min(1, dt * 7);
    this.engine?.update(now, this.loud);
    this.renderer.render(this.scene, this.eye);
  }
}

/** All 12 side by side, for checking and showing off the models. */
export function runGarage(canvas: HTMLCanvasElement): () => void {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor('#0f2322');
  const scene = new THREE.Scene();
  addLights(scene);
  const eye = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
  eye.position.set(5.5, 10.5, 19);
  eye.lookAt(0, 0.1, 0);
  const fleet = VEHICLES.map(({ id }, index) => {
    const vehicle = makeVehicle(id);
    vehicle.root.position.set(((index % 4) - 1.5) * 3.3, 0, (Math.floor(index / 4) - 1) * 3.5);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.08, 28), new THREE.MeshStandardMaterial({ color: '#24504c' }));
    plate.position.copy(vehicle.root.position).setY(-0.05);
    scene.add(vehicle.root, plate);
    return vehicle;
  });
  let last = 0;
  renderer.setAnimationLoop((ms) => {
    const now = ms / 1000;
    const dt = Math.min(0.05, now - last);
    last = now;
    const { clientWidth: width, clientHeight: height } = canvas;
    renderer.setSize(width, height, false);
    eye.aspect = width / height;
    eye.updateProjectionMatrix();
    fleet.forEach((vehicle) => vehicle.update(now, 1, dt));
    renderer.render(scene, eye);
  });
  return () => {
    renderer.setAnimationLoop(null);
    fleet.forEach(disposeVehicle);
    renderer.dispose();
  };
}
