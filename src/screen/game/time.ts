/** Waits, but never holds the game up: it ends at once when the page is or becomes hidden. */
export function pause(ms: number): Promise<void> {
  return new Promise((done) => {
    if (document.hidden || ms <= 0) return done();
    const finish = () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', finish);
      done();
    };
    const timer = setTimeout(finish, ms);
    document.addEventListener('visibilitychange', finish);
  });
}
