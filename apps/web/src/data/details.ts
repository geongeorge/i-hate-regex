import type { PatternDetail } from '~/types/regex'

const details = import.meta.glob<PatternDetail>('../content/details/*.json', { eager: true, import: 'default' })
const snippets = import.meta.glob<string>('../content/instead/*.js', { eager: true, import: 'default', query: '?raw' })

/** Every claim in here is run by scripts/check-content.mjs. */
export function getPatternDetail(id: string) {
  const detail = details[`../content/details/${id}.json`]
  const code = snippets[`../content/instead/${id}.js`]
  if (!detail || !code) return undefined
  const { verdict, cases, failures, instead } = detail
  return { verdict, cases, failures, instead: { title: instead.title, body: instead.body, code: code.trim() } }
}
