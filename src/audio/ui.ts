import type { SfxId } from '../content/sfx';
import { play, preload, soundsAsked } from './mixer';

const PRESS = 'button, a[href], summary, [role="button"], [role="switch"], [role="tab"], [role="radio"], input[type="checkbox"], input[type="radio"]';
let installed = false;

/**
 * Gives every button, link, switch and slider its sound, with one set of listeners on the page.
 * `data-sfx="confirm"` (any id) on a control, or on something around it, picks another sound. `data-sfx="none"` is silent.
 */
export function installUiSounds(): void {
  if (installed) return;
  installed = true;
  preload(['tap', 'toggle', 'tick', 'error', 'confirm', 'back', 'open', 'close', 'focus', 'turn']);

  // `click` covers fingers, mouse, keyboard and the phone's remote, exactly once each, and never fires while scrolling.
  document.addEventListener('click', (event) => {
    const control = find(event.target);
    if (!control) return;
    if (control.getAttribute('aria-disabled') === 'true') return refuse();
    const id = choice(control) ?? (control.matches('[role="switch"], input') ? 'toggle' : 'tap');
    if (id === 'none') return;
    const before = soundsAsked();
    // After the button's own code has run: if that played something, this would be a second sound.
    setTimeout(() => soundsAsked() === before && play(id as SfxId));
  }, true);

  // A disabled button gets no click, only this.
  document.addEventListener('pointerdown', (event) => {
    const control = event.isPrimary && event.button === 0 ? find(event.target) : null;
    if (control?.matches(':disabled') && choice(control) !== 'none') refuse();
  }, true);

  let last = '';
  let lastAt = 0;
  document.addEventListener('input', (event) => {
    const slider = event.target as HTMLInputElement;
    if (slider.type !== 'range' || choice(slider) === 'none' || slider.value === last) return;
    last = slider.value;
    // A fast drag passes many steps. More than about 25 ticks a second is only noise.
    if (event.timeStamp - lastAt < 40) return;
    lastAt = event.timeStamp;
    const [low, high] = [Number(slider.min || 0), Number(slider.max || 100)];
    const part = high > low ? (Number(slider.value) - low) / (high - low) : 0;
    play((choice(slider) as SfxId) ?? 'tick', { pitch: 0.9 + 0.35 * part });
  }, true);
}

const find = (target: EventTarget | null): Element | null => (target instanceof Element ? target.closest(PRESS) : null);
const choice = (control: Element): string | undefined => control.closest<HTMLElement>('[data-sfx]')?.dataset.sfx;
const refuse = (): void => play('error', { gain: 0.5 });
