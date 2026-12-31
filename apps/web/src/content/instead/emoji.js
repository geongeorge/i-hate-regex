// The v flag knows whole emoji, including flags, families and skin tones.
// It needs Node 20 or a browser from late 2023 onwards.
export function findEmoji(text) {
  return text.match(/\p{RGI_Emoji}/gv) ?? []
}
