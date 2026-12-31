// The C99 keywords you are likely to meet. Newer standards add more.
const keywords = new Set(
  `auto break case char const continue default do double else enum extern float
  for goto if inline int long register restrict return short signed sizeof static
  struct switch typedef union unsigned void volatile while`.split(/\s+/),
)

export function isCIdentifier(name) {
  return /^[a-zA-Z_][0-9a-zA-Z_]*$/.test(name) && !keywords.has(name)
}
