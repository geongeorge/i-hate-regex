export function parseLatLong(input) {
  const parts = input.split(',').map((part) => part.trim())
  if (parts.length !== 2 || parts.includes('')) return null
  const [lat, long] = parts.map(Number)
  // NaN fails both comparisons, so words are rejected too.
  return Math.abs(lat) <= 90 && Math.abs(long) <= 180 ? [lat, long] : null
}
