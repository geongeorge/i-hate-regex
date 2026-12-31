import { createFileRoute, Link } from '@tanstack/react-router'
import { HighlightedText, findMatches } from '~/components/MatchPreview'
import cheatsheet from '~/content/cheatsheet.json'
import { canonicalLink, seo } from '~/utils/seo'

export const Route = createFileRoute('/cheatsheet')({
  head: () => ({
    meta: seo({
      title: 'Regex basics and cheatsheet — iHateRegex',
      description: 'The building blocks of regex in plain English, with an example for each: characters, repetition, positions, groups and lookarounds.',
      path: '/cheatsheet',
    }),
    links: [canonicalLink('/cheatsheet')],
  }),
  component: Cheatsheet,
})

function Example({ regex, text }: { regex: string; text: string }) {
  const end = regex.lastIndexOf('/')
  const all = findMatches(regex.slice(1, end), regex.slice(end + 1), text)
  const matches = regex.slice(end + 1).includes('g') ? all : all.slice(0, 1)
  return <span className="basics-example"><HighlightedText text={text} matches={matches} /></span>
}

function Cheatsheet() {
  return (
    <main className="page page-narrow">
      <header className="page-intro">
        <h1>Regex basics</h1>
        <p>A regex describes the text you’re looking for. It’s made of a few small pieces, and you only need the first four groups for most jobs. The highlighted part is what each one finds.</p>
      </header>
      {cheatsheet.map((group) => (
        <section key={group.title} className="basics-group">
          <h2>{group.title}</h2>
          <p>{group.intro}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.regex}>
                <code>{item.regex}</code>
                <span>{item.usage}</span>
                <Example regex={item.regex} text={item.example} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="empty-state">
        <h2>Ready to try it?</h2>
        <p>Mix these together in the playground, or start from a pattern that already works.</p>
        <Link to="/playground" className="button primary-button">Open playground</Link>{' '}
        <Link to="/" className="button ghost-button">Browse patterns</Link>
      </div>
    </main>
  )
}
