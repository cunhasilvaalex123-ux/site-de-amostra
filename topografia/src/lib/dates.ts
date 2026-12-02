/** YYYY-MM-DD for today + n days (local calendar date of the runtime). */
export function isoDateInDays(n: number): string {
  return new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
}
