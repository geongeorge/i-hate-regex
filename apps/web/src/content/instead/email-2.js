// Lets the URL parser handle the domain, including non-English ones.
export function normalizeEmail(input) {
  const at = input.lastIndexOf('@')
  const local = input.slice(0, at)
  const domain = input.slice(at + 1)
  if (at < 1 || /[\s/?#:\\]/.test(domain)) return null
  try {
    const { hostname } = new URL(`http://${domain}`)
    return hostname.includes('.') ? `${local}@${hostname}` : null
  } catch {
    return null
  }
}
