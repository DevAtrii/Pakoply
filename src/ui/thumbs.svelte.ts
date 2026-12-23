import type { VehicleId } from '../content/vehicles';

/** 3D pictures arrive a moment after the page, so joining never waits for them. */
export const thumbs = $state<{ all: Partial<Record<VehicleId, string>> }>({ all: {} });
let asked = false;

export async function loadThumbs(): Promise<void> {
  if (asked) return;
  asked = true;
  try {
    const { renderThumbs } = await import('../three/stage');
    thumbs.all = renderThumbs();
  } catch {
    // No 3D on this device: the flat drawings stay.
  }
}
