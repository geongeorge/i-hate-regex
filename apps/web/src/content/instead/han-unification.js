// Unicode keeps the list of Han characters up to date for you.
export function isHan(text) {
  return /^\p{Script=Han}+$/u.test(text)
}
