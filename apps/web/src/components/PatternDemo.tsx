import { ArrowRight, Check, X } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import { useRef, useState } from 'react'

/** Joined together, the parts must equal the pattern's regex in regexes.json. */
const demos = [
  {
    id: 'email',
    name: 'Email',
    text: 'hello@example.com',
    parts: [['[^@ \\t\\r\\n]+', 'name'], ['@', 'at'], ['[^@ \\t\\r\\n]+', 'site'], ['\\.', 'dot'], ['[^@ \\t\\r\\n]+', 'ending']],
  },
  {
    id: 'jira-ticket',
    name: 'Ticket',
    text: 'BUG-42',
    parts: [['[A-Z]{2,}', '2 or more capitals'], ['-', 'dash'], ['\\d+', 'digits']],
  },
  {
    id: 'e164-phone',
    name: 'Phone',
    text: '+14155552671',
    parts: [['^', 'start'], ['\\+', 'plus'], ['[1-9]', 'not zero'], ['\\d{1,14}', 'up to 14 digits'], ['$', 'end']],
  },
  {
    id: 'mac-address',
    name: 'MAC',
    text: '01:02:03:04:ab:cd',
    parts: [['^', 'start'], ['[a-fA-F0-9]{2}', 'a pair'], ['(:[a-fA-F0-9]{2}){5}', 'colon and a pair, 5 times'], ['$', 'end']],
  },
] satisfies Array<{ id: string; name: string; text: string; parts: Array<[string, string]> }>

/** Splits the text into the slice each part matched, plus anything around it. */
function splitByPart(parts: Array<[string, string]>, text: string) {
  const regex = new RegExp(parts.map(([source], index) => `(?<part${index}>${source})`).join(''), 'd')
  const match = regex.exec(text)
  if (!match) return null
  const slices = parts.map((_, index) => {
    const [start, end] = match.indices!.groups![`part${index}`]!
    return { part: index, text: text.slice(start, end) }
  })
  const [start, end] = match.indices![0]!
  return [{ part: null, text: text.slice(0, start) }, ...slices, { part: null, text: text.slice(end) }]
}

export function PatternDemo() {
  const [selected, setSelected] = useState(0)
  const demo = demos[selected]
  const [text, setText] = useState(demo.text)
  const [active, setActive] = useState<number | null>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const slices = splitByPart(demo.parts, text)

  function choose(index: number) {
    setSelected(index)
    setText(demos[index].text)
    setActive(null)
  }

  return (
    <section className="demo" aria-label="Try a pattern">
      <div className="demo-choices" role="group" aria-label="Pattern to try">
        {demos.map((option, index) => (
          <button key={option.id} type="button" aria-pressed={index === selected} onClick={() => choose(index)}>{option.name}</button>
        ))}
      </div>

      <div className={`demo-input ${slices ? 'is-match' : 'is-miss'}`}>
        <div className="demo-text">
          <div ref={overlay} aria-hidden="true">
            {slices
              ? slices.map((slice, index) => slice.text && (
                  <span key={index} className={slice.part === null ? '' : `part part-${slice.part} ${active === slice.part ? 'active' : ''}`}>{slice.text}</span>
                ))
              : text}
          </div>
          <input value={text} onChange={(event) => setText(event.target.value)} onScroll={(event) => { overlay.current!.scrollLeft = event.currentTarget.scrollLeft }} maxLength={26} aria-label="Text to try" spellCheck={false} autoComplete="off" autoCapitalize="off" />
        </div>
        <span className="demo-result" role="status">
          {slices ? <Check size={15} weight="bold" /> : <X size={15} weight="bold" />}
          {slices ? 'Match' : 'No match'}
        </span>
      </div>

      <ol className="demo-parts" onMouseLeave={() => setActive(null)}>
        {demo.parts.map(([source, label], index) => (
          <li key={index} className={`part part-${index} ${active === index ? 'active' : ''} ${slices ? '' : 'off'}`} onMouseEnter={() => setActive(index)}>
            <code>{source}</code>
            <span>{label}</span>
          </li>
        ))}
      </ol>

      <Link to="/expr/$id" params={{ id: demo.id }} className="demo-link">See how it works <ArrowRight size={15} weight="bold" /></Link>
    </section>
  )
}
