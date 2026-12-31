import { createFileRoute } from '@tanstack/react-router'
import cheatsheet from '~/content/cheatsheet.json'
import { canonicalLink, seo } from '~/utils/seo'

export const Route = createFileRoute('/cheatsheet')({
  head: () => ({
    meta: seo({
      title: 'Regex cheatsheet — iHateRegex',
      description: 'The tiny regex cheat sheet: anchors, character classes, quantifiers, groups, and lookarounds at a glance.',
      path: '/cheatsheet',
    }),
    links: [canonicalLink('/cheatsheet')],
  }),
  component: Cheatsheet,
})

function Cheatsheet() {
  return (
    <main className="page">
      <header className="page-intro">
        <h1>Regex cheatsheet</h1>
        <p>The pieces that patterns are made of.</p>
      </header>
      <dl className="cheat-list">
        {cheatsheet.map((item) => (
          <div key={item.regex}>
            <dt><code>{item.regex}</code></dt>
            <dd dangerouslySetInnerHTML={{ __html: item.usage }} />
          </div>
        ))}
      </dl>
    </main>
  )
}
