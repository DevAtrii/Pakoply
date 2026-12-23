/**
 * Shows a new value at once and lets go when the room has answered.
 * Without it, quick taps on a phone far away would all start from the same old value.
 */
export function held<T>(real: () => T, send: (value: T) => void): { now: T } {
  let mine = $state.raw<{ value: T } | null>(null);
  let letGo: ReturnType<typeof setTimeout> | undefined;
  return {
    get now() {
      return mine ? mine.value : real();
    },
    set now(value: T) {
      mine = { value };
      clearTimeout(letGo);
      letGo = setTimeout(() => (mine = null), 700);
      send(value);
    },
  };
}

export const calm = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
