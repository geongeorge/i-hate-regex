import { type UIEvent, useRef } from 'react'

type Match = {
  index: number
  text: string
}

export function findMatches(pattern: string, flags: string, text: string): Array<Match> {
  if (!pattern || !text) return []

  try {
    const scanFlags = flags.includes('g') ? flags : `${flags}g`
    const regex = new RegExp(pattern, scanFlags)
    return Array.from(text.matchAll(regex))
      .filter((match) => match[0].length > 0 && match.index !== undefined)
      .map((match) => ({ index: match.index, text: match[0] }))
  } catch {
    return []
  }
}

export function HighlightedText({ text, matches }: { text: string; matches: Array<Match> }) {
  if (!matches.length) return <>{text}</>

  const parts: Array<React.ReactNode> = []
  let cursor = 0

  matches.forEach((match, index) => {
    if (match.index < cursor) return
    parts.push(text.slice(cursor, match.index))
    parts.push(
      <mark key={`${match.index}-${index}`} className="match-mark">
        {match.text}
      </mark>,
    )
    cursor = match.index + match.text.length
  })
  parts.push(text.slice(cursor))
  return <>{parts}</>
}

type Props = {
  title: string
  pattern: string
  flags: string
  text: string
  onChange: (value: string) => void
  error: string | null
  readOnly?: boolean
}

export function MatchPreview({ title, pattern, flags, text, onChange, error, readOnly = false }: Props) {
  const matches = error ? [] : findMatches(pattern, flags, text)
  const highlightsRef = useRef<HTMLDivElement>(null)

  function syncHighlightScroll(event: UIEvent<HTMLTextAreaElement>) {
    const highlights = highlightsRef.current
    if (!highlights) return
    highlights.scrollTop = event.currentTarget.scrollTop
    highlights.scrollLeft = event.currentTarget.scrollLeft
  }

  return (
    <section className="panel match-panel" aria-labelledby="test-title">
      <div className="panel-heading">
        <h2 id="test-title">{title}</h2>
        <span className="match-count" aria-live="polite">
          {matches.length} {matches.length === 1 ? 'match' : 'matches'}
        </span>
      </div>

      <p className="panel-hint">Type or paste anything. Matches light up as you go.</p>

      <div className="match-editor">
        <div ref={highlightsRef} className="match-highlights" aria-hidden="true">
          <HighlightedText text={text} matches={matches} />
        </div>
        <textarea
          aria-label="Text to test against the regular expression"
          value={text}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Type something here"
          spellCheck={false}
          readOnly={readOnly}
          rows={Math.min(16, Math.max(5, text.split('\n').length + 1))}
          onScroll={syncHighlightScroll}
        />
      </div>
    </section>
  )
}
