// Accepts colons, dashes, Cisco dots or no separator. Returns one format.
export function normalizeMac(input) {
  const hex = input.replace(/[:.-]/g, '').toLowerCase()
  return /^[0-9a-f]{12}$/.test(hex) ? hex.match(/../g).join(':') : null
}
