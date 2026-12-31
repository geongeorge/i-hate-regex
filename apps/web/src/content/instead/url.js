export function parseHttpUrl(input) {
  try {
    const url = new URL(input)
    // Without this check, javascript: and data: links get through.
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}
