// Returns the version (1 to 8), or null if this is not a standard UUID.
export function uuidVersion(input) {
  const match = /^[0-9a-f]{8}-[0-9a-f]{4}-([1-8])[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.exec(input)
  return match ? Number(match[1]) : null
}
