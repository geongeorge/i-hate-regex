export function parseDayFirst(input) {
  const parts = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(input)
  if (!parts) return null
  const [day, month, year] = parts.slice(1).map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  // Date rolls 31 April over to 1 May, so check that nothing moved.
  const real = date.getUTCDate() === day && date.getUTCMonth() === month - 1
  return real && date.getUTCFullYear() === year ? date.toISOString().slice(0, 10) : null
}
