import { createFileRoute } from '@tanstack/react-router'
import { RegexWorkbench } from '~/components/RegexWorkbench'
import { canonicalLink, seo } from '~/utils/seo'

export const Route = createFileRoute('/playground')({
  head: () => ({
    meta: seo({
      title: 'Regex playground — iHateRegex',
      description: 'Write a regular expression, test it live, watch its railroad diagram, and share one link with your team.',
      path: '/playground',
    }),
    links: [canonicalLink('/playground')],
  }),
  component: Playground,
})

const starter = {
  title: 'Untitled regex',
  pattern: '^[a-z0-9_-]{3,16}$',
  flags: 'gmi',
  testText: ['dev_user', 'regex-fan', 'no spaces', 'ab'].join('\n'),
  notes: 'A username with 3 to 16 letters, numbers, underscores or hyphens. Change anything you like.',
}

function Playground() {
  return <RegexWorkbench initialDraft={starter} />
}
