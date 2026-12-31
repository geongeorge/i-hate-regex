const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

// Checks the last character before trusting the PAN inside.
export function panFromGstin(input) {
  const gstin = input.trim().toUpperCase()
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin)) return null
  const sum = [...gstin.slice(0, 14)].reduce((total, char, index) => {
    const product = alphabet.indexOf(char) * (index % 2 ? 2 : 1)
    return total + Math.floor(product / 36) + (product % 36)
  }, 0)
  return alphabet[(36 - (sum % 36)) % 36] === gstin[14] ? gstin.slice(2, 12) : null
}
