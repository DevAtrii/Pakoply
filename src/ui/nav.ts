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
  if (key === 'ok') return current && items.includes(current) ? current.click() : items[0]?.focus();
  if (key === 'back') return current?.blur();
  if (!current || !items.includes(current)) return items[0]?.focus();

  const from = current.getBoundingClientRect();
  const cx = from.x + from.width / 2;
  const cy = from.y + from.height / 2;
  let best: HTMLElement | undefined;
  let bestCost = Infinity;
  for (const item of items) {
    if (item === current) continue;
    const box = item.getBoundingClientRect();
    const dx = box.x + box.width / 2 - cx;
    const dy = box.y + box.height / 2 - cy;
    const ahead = key === 'left' ? -dx : key === 'right' ? dx : key === 'up' ? -dy : dy;
    if (ahead < 4) continue;
    const cost = ahead + 2.5 * Math.abs(key === 'left' || key === 'right' ? dy : dx);
    if (cost < bestCost) [best, bestCost] = [item, cost];
  }
  best?.focus();
  best?.scrollIntoView({ block: 'nearest' });
}

/** Name of the highlighted control, for the phone's display. */
export function focusLabel(): string {
  const item = document.activeElement as HTMLElement | null;
  return item?.matches('[data-nav]') ? (item.getAttribute('aria-label') ?? item.textContent ?? '').trim() : '';
}

const KEYS: Record<string, PadKey> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
export const padKeyFrom = (event: KeyboardEvent): PadKey | undefined => KEYS[event.key];
