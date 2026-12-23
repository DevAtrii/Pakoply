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
