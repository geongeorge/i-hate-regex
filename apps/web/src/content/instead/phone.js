// Stores one format however the number was typed.
// It does not strip national prefixes, such as the 0 in UK "020".
export function toInternational(input, countryCode) {
  const digits = input.replace(/\D/g, '')
  const full = input.trim().startsWith('+') ? digits : countryCode + digits
  return full.length >= 8 && full.length <= 15 ? `+${full}` : null
}
