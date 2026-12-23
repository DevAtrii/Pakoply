import type { PadKey } from '../net/protocol';

/** Moves focus to the nearest control in that direction. Used by the phone pad and by TV remotes. */
export function moveFocus(key: PadKey, root: ParentNode = document): void {
  const items = [...root.querySelectorAll<HTMLElement>('[data-nav]')].filter(
    (item) => item.offsetParent !== null && !(item as HTMLButtonElement).disabled && getComputedStyle(item).pointerEvents !== 'none',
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

const KEYS: Record<string, PadKey> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
export const padKeyFrom = (event: KeyboardEvent): PadKey | undefined => KEYS[event.key];
