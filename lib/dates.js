// Google reads dates in structured data as ISO 8601 date-times and flags a
// value without a time and timezone ("Invalid datetime value", "missing a
// timezone"). Content dates on this site are calendar days (YYYY-MM-DD), so
// they are written as the start of that day in UTC. A value that already has
// a time and timezone is passed through unchanged.
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export function isoDateTime(value) {
  if (!value) return value;
  const s = String(value);
  return DAY.test(s) ? `${s}T00:00:00.000Z` : s;
}
