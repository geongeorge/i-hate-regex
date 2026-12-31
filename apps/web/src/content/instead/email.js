// Catches typos only. The confirmation email does the real check.
export function looksLikeEmail(input) {
  const at = input.lastIndexOf('@')
  return at > 0 && at < input.length - 1 && !/\s/.test(input)
}
