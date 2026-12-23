export const NOTES = [5000, 1000, 500, 100, 50, 20, 10] as const;
export type NoteValue = (typeof NOTES)[number];

export const rupees = (amount: number): string => `Rs ${Math.abs(Math.round(amount)).toLocaleString('en')}`;

/** Splits an amount into notes, biggest first. `most` caps how many are drawn on screen. */
export function toNotes(amount: number, most = Infinity): NoteValue[] {
  const notes: NoteValue[] = [];
  let left = Math.round(Math.abs(amount));
  for (const value of NOTES) {
    while (left >= value && notes.length < most) {
      notes.push(value);
      left -= value;
    }
  }
  return notes;
}

/** Every amount in the lists is written for a game that starts with this much. */
export const NORMAL_START = 25_000;

/**
 * The same amount in a game that starts with more or less money, so prices are always fair:
 * a place costs the same share of what people begin with. Rounded, so it stays easy to read.
 */
export function fair(amount: number, startMoney: number): number {
  if (startMoney === NORMAL_START || amount === 0) return amount;
  const exact = (Math.abs(amount) * startMoney) / NORMAL_START;
  const step = exact < 1000 ? 10 : exact < 10_000 ? 100 : 500;
  return Math.sign(amount) * Math.max(step, Math.round(exact / step) * step);
}

/** Changes every 'Rs 800' in a text to the amount of this game. */
export const fairText = (text: string, startMoney: number): string =>
  text.replace(/Rs (\d[\d,]*\d|\d)/g, (_, amount: string) => rupees(fair(Number(amount.replaceAll(',', '')), startMoney)));
