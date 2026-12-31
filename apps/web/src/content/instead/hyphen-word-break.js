// Join the halves only when the result is a word you know.
export function joinBrokenWords(text, words) {
  return text.replace(/(\p{L}+)-[ \t]*\r?\n[ \t]*(\p{L}+)/gu, (_, start, end) =>
    words.includes((start + end).toLowerCase()) ? start + end : `${start}-${end}`,
  )
}
