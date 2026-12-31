import ReactMarkdown from 'react-markdown'
import { CopyButton } from './CopyButton'
import type { PatternClaim } from '~/types/regex'

/** Makes characters you can't see readable. */
function showText(text: string) {
  if (!text) return <em>empty</em>
  return text.replace(/\r/g, '␍').replace(/\n/g, '␊\n').replace(/\t/g, '⇥').replace(/^ +| +$/g, (spaces) => '␣'.repeat(spaces.length))
}

function ClaimTable({ claims, caption, className = '' }: { claims: Array<PatternClaim>; caption: string; className?: string }) {
  return (
    <table className={`claim-table ${className}`}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr><th scope="col">Text</th><th scope="col">Result</th><th scope="col">Why</th></tr>
      </thead>
      <tbody>
        {claims.map((claim) => (
          <tr key={claim.text}>
            <td><code>{showText(claim.text)}</code></td>
            <td className={claim.match ? 'claim-match' : 'claim-miss'}>
              {claim.match ? 'Match' : 'No match'}
              {claim.finds && <span>Finds <code>{showText(claim.finds)}</code></span>}
            </td>
            <td><InlineMarkdown>{claim.note}</InlineMarkdown></td>
          </tr>
        ))}
      </tbody>
    </table>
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
        <h2>Edge cases</h2>
        <ClaimTable claims={cases} caption="Edge cases" />
      </section>

      <section className="detail-section" id="known-failures">
        <h2>Where it goes wrong</h2>
        <ClaimTable claims={failures} caption="Known failures" className="failure-table" />
      </section>

      <section className="detail-section" id="instead">
        <h2>{instead.title}</h2>
        <p><InlineMarkdown>{instead.body}</InlineMarkdown></p>
        <div className="code-block">
          <div className="code-block-bar"><span>JavaScript</span><CopyButton text={instead.code} label="Copy code" /></div>
          <pre tabIndex={0}><code>{instead.code}</code></pre>
        </div>
      </section>
    </>
  )
}
