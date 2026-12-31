import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { InlineMarkdown, PatternDetail } from '~/components/PatternDetail'
import { RegexWorkbench } from '~/components/RegexWorkbench'
import { getCatalogDraft, getCatalogEntry, getRelatedEntries } from '~/data/catalog'
import { getPatternDetail } from '~/data/details'
import { canonicalLink, jsonLd, seo, siteUrl } from '~/utils/seo'

export const Route = createFileRoute('/expr/$id')({
  loader: ({ params }) => {
    const draft = getCatalogDraft(params.id)
    const entry = getCatalogEntry(params.id)
    if (!draft || !entry) throw notFound()
    return {
      draft,
      detail: getPatternDetail(entry.id),
      description: entry.description,
      id: entry.id,
      title: entry.title,
      related: getRelatedEntries(entry.id).map(({ id, title }) => ({ id, title })),
    }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo({
          title: `${loaderData.draft.title} regex — iHateRegex`,
          description: loaderData.description,
          image: `${siteUrl}/og/${loaderData.id}.png`,
          imageAlt: `Railroad diagram for the ${loaderData.title} regex`,
          path: `/expr/${loaderData.id}`,
        })
      : [{ title: 'Regex — iHateRegex' }],
    links: loaderData ? [canonicalLink(`/expr/${loaderData.id}`)] : [],
    scripts: loaderData
      ? [
          jsonLd({
            '@type': 'TechArticle',
            headline: `${loaderData.title} regex`,
            description: loaderData.description,
            url: `${siteUrl}/expr/${loaderData.id}`,
            image: `${siteUrl}/og/${loaderData.id}.png`,
            author: { '@type': 'Organization', name: 'iHateRegex', url: siteUrl },
            publisher: { '@type': 'Organization', name: 'iHateRegex', url: siteUrl },
          }),
          jsonLd({
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Library', item: siteUrl },
              { '@type': 'ListItem', position: 2, name: `${loaderData.title} regex`, item: `${siteUrl}/expr/${loaderData.id}` },
            ],
          }),
        ]
      : [],
  }),
  component: LibraryRegex,
})

function LibraryRegex() {
  const { draft, description, detail, id, related } = Route.useLoaderData()

  return (
    <RegexWorkbench
      initialDraft={draft}
      mode="library"
      embedPath={`/embed/expr/${id}`}
      intro={
        <>
          <p className="pattern-lead">{description}</p>
          {detail && (
            <p className="verdict">
              <strong>Good to know</strong>
              <span><InlineMarkdown>{detail.verdict}</InlineMarkdown> <a href="#instead">What to do instead</a></span>
            </p>
          )}
        </>
      }
    >
      {detail && <PatternDetail {...detail} />}
      {related.length > 0 && (
        <nav className="detail-section" aria-labelledby="related-title">
          <h2 id="related-title">You might also need</h2>
          <ul className="related">
            {related.map((item) => (
              <li key={item.id}><Link to="/expr/$id" params={{ id: item.id }}>{item.title}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </RegexWorkbench>
  )
}
