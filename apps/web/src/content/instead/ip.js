export function isIPv4(input) {
  const parts = input.split('.')
  return parts.length === 4 && parts.every((part) => {
    const value = Number(part)
    // String(value) === part rejects "010", "1e2" and the empty string.
    return String(value) === part && value >= 0 && value <= 255
  })
}
