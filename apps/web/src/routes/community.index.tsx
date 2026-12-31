import { createFileRoute, Link } from '@tanstack/react-router'
import { listCommunityRegexDocuments } from '~/server/regexes'
import { canonicalLink, seo } from '~/utils/seo'

export const Route = createFileRoute('/community/')({
  loader: () => listCommunityRegexDocuments(),
  head: () => ({
    meta: seo({
      title: 'Community regexes — iHateRegex',
      description: 'Regular expressions published by the community, each with a railroad diagram, live matching, and notes.',
      path: '/community',
    }),
    links: [canonicalLink('/community')],
  }),
  component: Community,
})

function Community() {
  const documents = Route.useLoaderData()

  return (
    <main className="page">
      <header className="page-intro">
        <h1>Community patterns</h1>
        <p>Made and shared by people like you. Open one to try it, or make it your own.</p>
      </header>

      {documents.length ? (
        <ul className="pattern-list">
          {documents.map((document) => (
            <li key={document.id}>
              <Link to="/community/$id" params={{ id: document.id }} className="pattern-row">
                <span className="pattern-name">{document.title}</span>
                <span className="pattern-description">By {document.ownerName ?? 'someone in the community'}, {new Date(document.publishedAt ?? document.updatedAt).toLocaleDateString('en', { dateStyle: 'medium', timeZone: 'UTC' })}</span>
                <code>{document.pattern}</code>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <h2>Nothing here yet</h2>
          <p>Save a regex, then publish it to share it here.</p>
          <Link to="/playground" className="button primary-button">Open playground</Link>
        </div>
      )}
    </main>
  )
}
