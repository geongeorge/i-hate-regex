import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { Plus } from '@phosphor-icons/react'
import { listMyRegexDocuments } from '~/server/regexes'
import { getSessionUser } from '~/server/session'

export const Route = createFileRoute('/me')({
  loader: async () => {
    const user = await getSessionUser()
    if (!user) throw redirect({ to: '/auth', search: { returnTo: '/me' } })
    return { user, documents: await listMyRegexDocuments() }
  },
  head: () => ({ meta: [{ title: 'My regexes — iHateRegex' }] }),
  component: MyRegexes,
})

function MyRegexes() {
  const { user, documents } = Route.useLoaderData()

  return (
    <main className="page">
      <header className="page-intro page-intro-actions">
        <div>
          <h1>My regexes</h1>
          <p>Signed in as {user.name}. Only you can see these until you publish them.</p>
        </div>
        <Link to="/playground" className="button primary-button"><Plus size={16} /> New regex</Link>
      </header>

      {documents.length ? (
        <ul className="pattern-list">
          {documents.map((document) => (
            <li key={document.id}>
              <Link to="/r/$id" params={{ id: document.id }} className="pattern-row">
                <span className="pattern-name">{document.title}</span>
                <span className="pattern-description">{document.isPublic ? 'Published' : 'Private'}, updated {new Date(document.updatedAt).toLocaleDateString('en', { dateStyle: 'medium', timeZone: 'UTC' })}</span>
                <code>{document.pattern}</code>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <h2>No saved regexes yet</h2>
          <p>Write one in the playground and save it here.</p>
          <Link to="/playground" className="button primary-button">Open playground</Link>
        </div>
      )}
    </main>
  )
}
