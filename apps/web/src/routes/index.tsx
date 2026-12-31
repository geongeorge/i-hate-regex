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
        <h1>Regex patterns, explained and tested</h1>
        <p>See what each one matches, where it goes wrong, and when to use something else.</p>
        <label className="catalog-search">
          <MagnifyingGlass size={18} />
          <span className="sr-only">Search patterns</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${catalog.length} patterns`} />
        </label>
      </header>

      {categories.map((category) => {
        const entries = results.filter((entry) => entry.category === category)
        if (!entries.length) return null
        return (
          <section key={category} className="pattern-group">
            <h2>{category}</h2>
            <ul className="pattern-list">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <Link to="/expr/$id" params={{ id: entry.id }} className="pattern-row">
                    <span className="pattern-name">{entry.title}</span>
                    <span className="pattern-description">{entry.description}</span>
                    <code>{entry.regex}</code>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      {!results.length && (
        <div className="empty-state">
          <h2>No patterns match “{query}”</h2>
          <p>Try a shorter word, or write your own.</p>
          <Link to="/playground" className="button primary-button">Open playground</Link>
        </div>
      )}
    </main>
  )
}
