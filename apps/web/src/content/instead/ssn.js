// Accepts any separators, and shows only what a person needs to see.
export function maskSsn(input) {
  const digits = input.replace(/[\s-]/g, '')
  return /^\d{9}$/.test(digits) ? `***-**-${digits.slice(-4)}` : null
}
