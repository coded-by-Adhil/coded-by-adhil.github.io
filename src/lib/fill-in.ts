/** Text that still contains a `[FILL IN ...]` placeholder is never shown. */
export const isUnfilled = (text: string) => text.includes('[FILL IN');

/** Drop unfilled strings, and list items holding one, from a content object. */
export function withoutUnfilled<T>(value: T): T {
  if (typeof value === 'string') return (isUnfilled(value) ? '' : value) as T;
  if (Array.isArray(value)) {
    return value.filter((item) => !isUnfilled(JSON.stringify(item))) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, withoutUnfilled(item)]),
    ) as T;
  }
  return value;
}
