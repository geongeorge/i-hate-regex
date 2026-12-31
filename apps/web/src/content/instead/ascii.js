// Returns the characters that would cause trouble, so you can show them.
export function nonAscii(input) {
  return [...input].filter((char) => char < ' ' || char > '~')
}
