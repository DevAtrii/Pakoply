/** The punchline under each place's hidden joke. One file per painter in captions/. */
const files = import.meta.glob<{ CAPTIONS: Record<string, string> }>('./captions/*.ts', { eager: true });
export const CAPTIONS: Record<string, string> = Object.assign({}, ...Object.values(files).map((file) => file.CAPTIONS));
