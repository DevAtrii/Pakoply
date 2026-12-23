import type { PadKey } from '../net/protocol';

/**
 * Moves focus to the nearest control in that direction. Used by the phone console and by TV remotes.
 * `data-nav="local"` marks controls that would cut the phone off, so only someone at the TV can reach them.
 */
export function moveFocus(key: PadKey, fromPhone = false): void {
  const items = [...document.querySelectorAll<HTMLElement>('[data-nav]')].filter(
    (item) => !(fromPhone && item.dataset.nav === 'local') && item.offsetParent !== null && !(item as HTMLButtonElement).disabled && getComputedStyle(item).pointerEvents !== 'none',
  );
  const current = document.activeElement as HTMLElement | null;
  const slider = current instanceof HTMLInputElement && current.type === 'range' && items.includes(current) ? current : null;
  // A slider has nothing to click. `press` lets it switch its sound on or off instead.
  if (key === 'ok' && slider) return void slider.dispatchEvent(new CustomEvent('press'));
  if (key === 'ok') return current && items.includes(current) ? current.click() : items[0]?.focus();
  if (key === 'back') return current?.blur();
  if (slider && (key === 'left' || key === 'right')) {
    const by = slideBy(Number(slider.min || 0), Number(slider.max || 100), Number(slider.step) || 1);
    const before = slider.value;
    slider.valueAsNumber += key === 'left' ? -by : by;
    if (slider.value === before) return;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }
  if (!current || !items.includes(current)) return items[0]?.focus();

  const from = current.getBoundingClientRect();
  const flat = key === 'left' || key === 'right';
  const nearest = (list: HTMLElement[]): HTMLElement | undefined => {
    let best: HTMLElement | undefined;
    let bestCost = Infinity;
    for (const item of list) {
      if (item === current) continue;
      const box = item.getBoundingClientRect();
      const dx = box.x + box.width / 2 - from.x - from.width / 2;
      const dy = box.y + box.height / 2 - from.y - from.height / 2;
      const ahead = key === 'left' ? -dx : key === 'right' ? dx : key === 'up' ? -dy : dy;
      if (ahead < 4) continue;
      let cost = ahead + 2.5 * Math.abs(flat ? dy : dx);
      if (!flat) {
        // Something in the same row is not above or below. Of the rest, whatever lies straight ahead wins, however wide it is.
        if (Math.abs(dy) < (box.height + from.height) / 2 - 4) continue;
        const aside = Math.max(0, Math.abs(dx) - (box.width + from.width) / 2);
        cost = ahead + 2.5 * aside + 0.3 * Math.abs(dx);
      }
      if (cost < bestCost) [best, bestCost] = [item, cost];
    }
    return best;
  };
  // Up and down stay inside a scrolling list until it ends, or its hidden part would be skipped for the buttons under it.
  const list = flat ? undefined : scrollerOf(current);
  const best = (list && nearest(items.filter((item) => list.contains(item)))) ?? nearest(items);
  best?.focus();
  best?.scrollIntoView({ block: 'nearest' });
}

function scrollerOf(item: HTMLElement): HTMLElement | undefined {
  for (let box = item.parentElement; box; box = box.parentElement) {
    if (box.scrollHeight > box.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(box).overflowY)) return box;
  }
}

/** One press moves a slider about a tenth of its way, but never less than one step. */
export const slideBy = (min: number, max: number, step: number): number => Math.max(step, Math.round((max - min) / 10 / step) * step);

/** Name of the highlighted control, for the phone's display. */
export function focusLabel(): string {
  const item = document.activeElement as HTMLElement | null;
  return item?.matches('[data-nav]') ? (item.getAttribute('aria-label') ?? item.textContent ?? '').trim() : '';
}

const KEYS: Record<string, PadKey> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
export const padKeyFrom = (event: KeyboardEvent): PadKey | undefined => KEYS[event.key];
