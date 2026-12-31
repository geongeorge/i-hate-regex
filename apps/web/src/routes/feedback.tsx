import { createFileRoute } from '@tanstack/react-router'
import { RelayEmbed } from '~/components/RelayEmbed'
import { canonicalLink, seo } from '~/utils/seo'

export const Route = createFileRoute('/feedback')({
  head: () => ({
    meta: seo({
      title: 'Feature requests — iHateRegex',
      description: 'Suggest a feature for iHateRegex, or vote on what other people have already asked for.',
      path: '/feedback',
    }),
    links: [canonicalLink('/feedback')],
  }),
  component: Feedback,
})

function Feedback() {
  return (
    <main className="page">
      <header className="page-intro">
        <h1>Feature requests</h1>
        <p>Suggest something, or vote for an idea that’s already here.</p>
      </header>

      <RelayEmbed slot="feature-requests" />
    </main>
  )
}
