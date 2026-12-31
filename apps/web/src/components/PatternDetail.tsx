import { Check, X } from '@phosphor-icons/react'
import ReactMarkdown from 'react-markdown'
import { CopyButton } from './CopyButton'
import type { PatternClaim } from '~/types/regex'

/** Makes characters you can't see readable. */
function showText(text: string) {
  if (!text) return <em>empty</em>
  return text.replace(/\r/g, '␍').replace(/\n/g, '␊\n').replace(/\t/g, '⇥').replace(/^ +| +$/g, (spaces) => '␣'.repeat(spaces.length))
}

function ClaimList({ claims, wrong = false }: { claims: Array<PatternClaim>; wrong?: boolean }) {
  // In the "goes wrong" list, a match is the problem, so it doesn't get a tick.
  const labels = wrong ? { match: 'Gets through', miss: 'Missed' } : { match: 'Matches', miss: 'No match' }
  return (
    <ul className={`claim-list ${wrong ? 'claim-list-wrong' : ''}`}>
      {claims.map((claim) => (
        <li key={claim.text}>
          <div>
            <code className="claim-text">{showText(claim.text)}</code>
            <p>
              <InlineMarkdown>{claim.note}</InlineMarkdown>
              {claim.finds && claim.finds.length < claim.text.length && <> <span className="claim-finds">Finds only <code>{showText(claim.finds)}</code></span></>}
            </p>
          </div>
          <span className={`claim-result ${claim.match ? 'claim-match' : 'claim-miss'}`}>
            {claim.match && !wrong ? <Check size={14} weight="bold" /> : <X size={14} weight="bold" />}
            {claim.match ? labels.match : labels.miss}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function InlineMarkdown({ children }: { children: string }) {
  return <ReactMarkdown allowedElements={['code', 'a', 'strong']} unwrapDisallowed>{children}</ReactMarkdown>
}

type Props = {
  cases: Array<PatternClaim>
  failures: Array<PatternClaim>
  instead: { title: string; body: string; code: string }
}

export function PatternDetail({ cases, failures, instead }: Props) {
  return (
    <>
      <section className="detail-section" id="edge-cases">
        <h2>Tricky examples</h2>
        <ClaimList claims={cases} />
      </section>

      <section className="detail-section" id="known-failures">
        <h2>Where it goes wrong</h2>
        <p>Every pattern has blind spots. Here’s what to watch for with this one.</p>
        <ClaimList claims={failures} wrong />
      </section>

      <section className="detail-section" id="instead">
        <h2>What to do instead</h2>
        <h3>{instead.title}</h3>
        <p><InlineMarkdown>{instead.body}</InlineMarkdown></p>
        <div className="code-block">
          <div className="code-block-bar"><span>JavaScript</span><CopyButton text={instead.code} label="Copy code" /></div>
          <pre tabIndex={0}><code>{instead.code}</code></pre>
        </div>
      </section>
    </>
  )
}
