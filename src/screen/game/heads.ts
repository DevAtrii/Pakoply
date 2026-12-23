import type { VehicleId } from '../../content/vehicles';

/** Where each vehicle's head is in its picture, from the left and from the top. */
const HEAD: Record<VehicleId, [number, number]> = {
  rickshaw: [0.42, 0.14], chingchi: [0.36, 0.16], phatphati: [0.6, 0.27], truck: [0.36, 0.09], gaari: [0.46, 0.3], tonga: [0.33, 0.17],
  gadha: [0.8, 0.25], charpai: [0.36, 0.36], chappal: [0.4, 0.47], lota: [0.5, 0.23], cooker: [0.5, 0.28], markhor: [0.6, 0.2],
};
/** VehiclePic draws its picture this much larger than its box. */
const at = (part: number): string => `${((0.5 + (part - 0.5) * 1.22) * 100).toFixed(1)}%`;
/** Puts something on a vehicle's head, inside a square box that holds its picture. */
export const onHead = (id: VehicleId): string => `left: ${at(HEAD[id][0])}; top: ${at(HEAD[id][1])}`;
