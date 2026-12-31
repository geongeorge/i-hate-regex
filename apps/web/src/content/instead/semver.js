// Returns -1, 0 or 1. Both arguments must already be valid SemVer.
export function compareSemver(a, b) {
  const [left, right] = [a, b].map((version) => {
    const [core, ...rest] = version.split('+')[0].split('-')
    return { core: core.split('.'), pre: rest.length ? rest.join('-').split('.') : [] }
  })
  const byNumber = (x, y) => Math.sign(Number(x) - Number(y))
  for (let i = 0; i < 3; i++) {
    const order = byNumber(left.core[i], right.core[i])
    if (order) return order
  }
  // 1.0.0-alpha comes before 1.0.0.
  if (!left.pre.length || !right.pre.length) return Math.sign(right.pre.length - left.pre.length)
  for (let i = 0; i < Math.min(left.pre.length, right.pre.length); i++) {
    const [x, y] = [left.pre[i], right.pre[i]]
    if (x === y) continue
    const [xNumeric, yNumeric] = [x, y].map((part) => /^\d+$/.test(part))
    if (xNumeric && yNumeric) return byNumber(x, y)
    if (xNumeric !== yNumeric) return xNumeric ? -1 : 1
    return x < y ? -1 : 1
  }
  return Math.sign(left.pre.length - right.pre.length)
}
