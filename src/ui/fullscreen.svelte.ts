/**
 * Full screen for the TV and for phones.
 *
 * Browsers only allow it right after someone touches that same device. A command from a phone
 * does not count as a touch on the TV, so when the TV refuses, the next key or click there does it.
 */
export type FullState = 'off' | 'on' | 'touch' | 'never';

type OldDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
type OldElement = HTMLElement & { webkitRequestFullscreen?: () => void };

export const full = $state<{ now: FullState }>({ now: 'off' });

const doc = document as OldDocument;
const page = document.documentElement as OldElement;
const isFull = (): boolean => Boolean(doc.fullscreenElement ?? doc.webkitFullscreenElement);
let disarm = (): void => {};

function sync(): void {
  if (isFull()) full.now = 'on';
  else if (full.now === 'on') full.now = 'off';
}
document.addEventListener('fullscreenchange', sync);
document.addEventListener('webkitfullscreenchange', sync);

/** @param touched true when this runs directly from a key press or tap on this device */
export async function goFull(touched: boolean): Promise<void> {
  disarm();
  try {
    if (page.requestFullscreen) await page.requestFullscreen({ navigationUI: 'hide' });
    else if (page.webkitRequestFullscreen) page.webkitRequestFullscreen();
    else touched = true;
    if (!isFull()) await new Promise((done) => setTimeout(done, 300));
    if (!isFull()) throw new Error('refused');
    full.now = 'on';
  } catch {
    full.now = touched ? 'never' : 'touch';
    if (!touched) arm();
  }
}

export function leaveFull(): void {
  disarm();
  if (full.now === 'touch') full.now = 'off';
  if (!isFull()) return;
  if (doc.exitFullscreen) void doc.exitFullscreen().catch(() => {});
  else doc.webkitExitFullscreen?.();
}

function arm(): void {
  const go = (event: Event) => {
    // This press is only for full screen, so it must not also press a button underneath.
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event instanceof KeyboardEvent && event.key === 'Escape') leaveFull();
    else void goFull(true);
  };
  const timer = setTimeout(leaveFull, 30_000);
  window.addEventListener('keydown', go, true);
  window.addEventListener('click', go, true);
  disarm = () => {
    clearTimeout(timer);
    window.removeEventListener('keydown', go, true);
    window.removeEventListener('click', go, true);
    disarm = () => {};
  };
}
