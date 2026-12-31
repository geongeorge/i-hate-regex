import { createFileRoute, Link } from '@tanstack/react-router'
import { MagnifyingGlass } from '@phosphor-icons/react'
import { useMemo, useState } from 'react'
import { z } from 'zod'
import { catalog, categories } from '~/data/catalog'
import { canonicalLink, jsonLd, siteUrl } from '~/utils/seo'

export const Route = createFileRoute('/')({
  validateSearch: z.object({ q: z.string().optional() }).parse,
  head: () => ({
    links: [canonicalLink('/')],
    scripts: [
      jsonLd({
        '@type': 'WebSite',
        name: 'iHateRegex',
        url: siteUrl,
        description: 'Understand, test, and share regular expressions with railroad diagrams and plain-English explanations.',
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: `${siteUrl}/?q={search_term_string}` },
          'query-input': 'required name=search_term_string',
        },
      }),
    ],
  }),
  component: Home,
})

function Home() {
  const { q } = Route.useSearch()
  const [query, setQuery] = useState(q ?? '')
  const results = useMemo(() => {
    const normalized = query.toLowerCase().trim()
    if (!normalized) return catalog
    return catalog.filter((entry) =>
      [entry.id, entry.title, entry.tagline, entry.description, ...entry.tags].join(' ').toLowerCase().includes(normalized),
    )
  }, [query])

  return (
    <main className="page">
      <header className="home-intro">
        <div>
          <h1>Hate regex? Take it easy.</h1>
          <p>Find a pattern that works, see what every part of it does, and learn when you don’t need one at all.</p>
          <label className="catalog-search">
            <MagnifyingGlass size={20} />
            <span className="sr-only">What do you want to match?</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “email” or “date”" />
          </label>
          <p className="home-help">New to regex? <Link to="/cheatsheet">Start with the basics</Link></p>
        </div>
        <img src="/android-chrome-512x512.png" alt="" width="220" height="220" />
      </header>

      {categories.map((category) => {
        const entries = results.filter((entry) => entry.category === category)
        if (!entries.length) return null
        return (
          <section key={category} className="pattern-group">
            <h2>{category}</h2>
            <ul className="pattern-grid">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <Link to="/expr/$id" params={{ id: entry.id }} className="pattern-card">
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      {!results.length && (
        <div className="empty-state">
          <h2>Nothing for “{query}” yet</h2>
          <p>Try a shorter word, or make your own in the playground.</p>
          <Link to="/playground" className="button primary-button">Open playground</Link>
        </div>
      )}
    </main>
  )
}
