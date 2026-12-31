export function parsePort(input) {
  const port = Number(input)
  // String(port) === input rejects "", "080", "1e3" and " 80".
  return String(port) === input && Number.isInteger(port) && port >= 1 && port <= 65535 ? port : null
}
