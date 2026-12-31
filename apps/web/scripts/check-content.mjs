// Runs every claim the pattern pages make: each edge case and known failure
// against its regex, and each "use this instead" snippet against its tests.
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'

const content = new URL('../src/content/', import.meta.url)
const categories = ['People', 'Web and network', 'IDs and payments', 'Formats', 'Text']
const readJson = async (path) => JSON.parse(await readFile(new URL(path, content), 'utf8'))

const catalog = await readJson('regexes.json')
const problems = []
let claims = 0

for (const entry of catalog) {
  const report = (message) => problems.push(`${entry.id}: ${message}`)
  claims += 1
  if (!entry.example || !new RegExp(entry.regex, entry.flag.replace(/[gy]/g, '')).test(entry.example)) report('the example must match')
  if (!categories.includes(entry.category)) report(`unknown category "${entry.category}"`)

  try {
    const { verdict, cases, failures, instead } = await readJson(`details/${entry.id}.json`)
    if (!verdict) report('missing verdict')
    if (!cases?.length || !failures?.length) report('needs at least one case and one known failure')

    for (const { text, match, finds, note } of [...cases, ...failures]) {
      claims += 1
      const found = new RegExp(entry.regex, entry.flag.replace(/[gy]/g, '')).exec(text)
      const label = JSON.stringify(text)
      if (!note) report(`${label} has no note`)
      if (Boolean(found) !== match) report(`${label} should ${match ? 'match' : 'not match'}, but it ${found ? 'does' : "doesn't"}`)
      else if (found && found[0] !== (finds ?? text)) report(`${label} finds ${JSON.stringify(found[0])}; set "finds" to say so`)
    }

    const [run] = Object.values(await import(new URL(`instead/${entry.id}.js`, content)))
    if (!instead.tests?.length) report('the alternative has no tests')
    for (const { args, returns } of instead.tests) {
      claims += 1
      try {
        assert.deepEqual(run(...args), returns)
      } catch (cause) {
        report(`${run.name}(${args.map((arg) => JSON.stringify(arg)).join(', ')}) ${cause.message}`)
      }
    }
  } catch (cause) {
    report(cause.message)
  }
}

const ids = new Set(catalog.map((entry) => entry.id))
if (ids.size !== catalog.length) problems.push('regexes.json: duplicate id')
for (const folder of ['details', 'instead', 'regex']) {
  for (const file of await readdir(new URL(`${folder}/`, content))) {
    if (!ids.has(file.replace(/\.\w+$/, ''))) problems.push(`${folder}/${file}: no matching entry in regexes.json`)
  }
}

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`Checked ${claims} claims across ${catalog.length} patterns.`)
