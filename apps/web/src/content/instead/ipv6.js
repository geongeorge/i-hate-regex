// The URL parser validates the address and returns its shortest form,
// so two spellings of the same address compare equal.
export function canonicalIPv6(input) {
  if (!/^[0-9a-f:.]+$/i.test(input)) return null
  try {
    return new URL(`http://[${input}]`).hostname.slice(1, -1)
  } catch {
    return null
  }
}
