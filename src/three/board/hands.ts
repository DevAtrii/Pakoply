/** Fingers, mouse and trackpad on the board: drag, pinch, scroll, wheel and tap. */
export interface Hands {
  drag(dx: number, dy: number): void;
  zoom(by: number, at: { x: number; y: number }): void;
  tap(at: { x: number; y: number }): void;
}

export function listen(canvas: HTMLElement, hands: Hands): () => void {
  const down = new Map<number, { x: number; y: number }>();
  let travel = 0;
  let began = 0;
  let most = 0;
  const point = (event: MouseEvent) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const press = (event: PointerEvent) => {
    if (event.button > 0) return;
    if (!down.size) [travel, began, most] = [0, event.timeStamp, 0];
    down.set(event.pointerId, point(event));
    most = Math.max(most, down.size);
    canvas.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent) => {
    const before = down.get(event.pointerId);
    if (!before) return;
    const now = point(event);
    const other = [...down].find(([id]) => id !== event.pointerId)?.[1];
    down.set(event.pointerId, now);
    travel += Math.hypot(now.x - before.x, now.y - before.y);
    if (travel < 9) return;
    // Two fingers share the drag, and the gap between them is the zoom.
    hands.drag((now.x - before.x) / down.size, (now.y - before.y) / down.size);
    if (!other) return;
    const [wasFar, far] = [Math.hypot(before.x - other.x, before.y - other.y), Math.hypot(now.x - other.x, now.y - other.y)];
    if (wasFar > 20 && far > 20) hands.zoom(far / wasFar, { x: (now.x + other.x) / 2, y: (now.y + other.y) / 2 });
  };
  const lift = (event: PointerEvent) => {
    if (!down.delete(event.pointerId) || event.type === 'pointercancel') return;
    if (!down.size && most === 1 && travel < 9 && event.timeStamp - began < 500) hands.tap(point(event));
  };
  const wheel = (event: WheelEvent) => {
    event.preventDefault();
    // Two fingers on a trackpad push the board. Only browsers can tell them from a wheel, by this odd ratio.
    const { wheelDeltaY } = event as WheelEvent & { wheelDeltaY?: number };
    const fingers = !event.ctrlKey && event.deltaMode === 0 && (event.deltaX !== 0 || (wheelDeltaY !== undefined && wheelDeltaY === event.deltaY * -3));
    if (fingers) return hands.drag(-event.deltaX, -event.deltaY);
    const amount = event.deltaMode === 1 ? event.deltaY * 18 : event.deltaY;
    hands.zoom(Math.exp(-Math.max(-120, Math.min(120, amount)) * (event.ctrlKey ? 0.01 : 0.0018)), point(event));
  };
  // Safari reports a trackpad pinch in its own way. On a touch screen the fingers are already counted above.
  let grown = 1;
  const pinch = (event: Event) => {
    event.preventDefault();
    const { scale } = event as Event & { scale: number };
    if (event.type === 'gesturechange' && !down.size && scale > 0) hands.zoom(scale / grown, point(event as MouseEvent));
    grown = event.type === 'gesturechange' ? scale : 1;
  };
  canvas.style.touchAction = 'none';
  canvas.addEventListener('gesturestart', pinch);
  canvas.addEventListener('gesturechange', pinch);
  canvas.addEventListener('pointerdown', press);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', lift);
  canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('wheel', wheel, { passive: false });
  return () => {
    canvas.removeEventListener('pointerdown', press);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerup', lift);
    canvas.removeEventListener('pointercancel', lift);
    canvas.removeEventListener('wheel', wheel);
    canvas.removeEventListener('gesturestart', pinch);
    canvas.removeEventListener('gesturechange', pinch);
  };
}
