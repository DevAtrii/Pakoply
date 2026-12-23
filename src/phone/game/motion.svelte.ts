import { Shaker, type ShakeStep } from './shake';

/**
 * `none`: this phone cannot feel a shake, for example on plain http, or the player said no.
 * `ask`: an iPhone that needs a tap first. `on`: shaking works.
 */
export const motion = $state<{ now: 'none' | 'ask' | 'on' }>({ now: 'none' });

const KEY = 'pakoply.motion';
type Gate = { requestPermission?: () => Promise<'granted' | 'denied'> };
const gate = (): Gate | undefined => (globalThis as { DeviceMotionEvent?: Gate }).DeviceMotionEvent;
const saved = (): string | null => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

if (globalThis.isSecureContext && typeof gate()?.requestPermission === 'function' && saved() !== 'no') motion.now = 'ask';

/** Must be called from a tap. The answer is remembered, so nobody is asked twice. */
export async function askMotion(): Promise<void> {
  let answer = 'denied';
  try {
    answer = (await gate()?.requestPermission?.()) ?? 'denied';
  } catch {
    // Refused without a question. The button always works.
  }
  motion.now = answer === 'granted' ? 'on' : 'none';
  try {
    localStorage.setItem(KEY, answer === 'granted' ? 'yes' : 'no');
  } catch {
    // Private browsing. It asks again next time.
  }
}
/** Allowed in an earlier game, but the browser still wants a tap on every visit. */
export const allowedBefore = (): boolean => motion.now === 'ask' && saved() === 'yes';

/** Listens until the returned function is called. */
export function feelShakes(tell: (step: Exclude<ShakeStep, null>) => void, power: (power: number) => void): () => void {
  const shaker = new Shaker();
  const hear = (event: DeviceMotionEvent) => {
    const force = event.accelerationIncludingGravity ?? event.acceleration;
    if (!force || force.x === null || force.y === null || force.z === null) return;
    if (motion.now === 'none') motion.now = 'on';
    const step = shaker.feed(force.x, force.y, force.z, event.timeStamp);
    power(shaker.power);
    if (step) tell(step);
  };
  window.addEventListener('devicemotion', hear);
  return () => window.removeEventListener('devicemotion', hear);
}
