// Finds tags inside text. Each needs at least one letter, in any script.
export function findHashtags(text) {
  return text.match(/(?<![\p{L}\p{N}_&/])#(?=[\p{N}_]*\p{L})[\p{L}\p{M}\p{N}_]+/gu) ?? []
}
