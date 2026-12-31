import { ArrowRight, Check, PencilSimple, X } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import { useRef, useState } from 'react'

/** Joined together, the parts must equal the pattern's regex in regexes.json. */
const demos = [
  {
    id: 'email',
    name: 'Email',
    text: 'hello@example.com',
    parts: [
      ['[^@ \\t\\r\\n]+', 'anything but @ or space'],
      ['@', 'an @ sign'],
      ['[^@ \\t\\r\\n]+', 'anything but @ or space'],
      ['\\.', 'a dot'],
      ['[^@ \\t\\r\\n]+', 'anything but @ or space'],
    ],
  },
  {
    id: 'e164-phone',
    name: 'Phone',
    text: '+14155552671',
    parts: [
      ['^', 'start of the text'],
      ['\\+', 'a plus sign'],
      ['[1-9]', 'one digit, not 0'],
      ['\\d{1,14}', '1 to 14 more digits'],
      ['$', 'end of the text'],
    ],
  },
  {
    id: 'url-slug',
    name: 'URL slug',
    text: 'my-first-post',
    parts: [
      ['^', 'start of the text'],
      ['[a-z0-9]+', 'a word'],
      ['(?:-[a-z0-9]+)*', 'more words, each after a -'],
      ['$', 'end of the text'],
    ],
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
  const [hovered, setHovered] = useState<number | null>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const slices = splitByPart(demo.parts, text)
  const matched = demo.parts.map((_, index) => slices?.find((slice) => slice.part === index)?.text ?? '')
  // One part is always lit, so the link between text and pattern shows before anyone hovers.
  const active = slices ? hovered ?? matched.findIndex(Boolean) : null

  function choose(index: number) {
    setSelected(index)
    setText(demos[index].text)
    setHovered(null)
  }

  return (
    <section className="demo" aria-label="Try a pattern">
      <div className="demo-choices" role="group" aria-label="Pattern to try">
        {demos.map((option, index) => (
          <button key={option.id} type="button" aria-pressed={index === selected} onClick={() => choose(index)}>{option.name}</button>
        ))}
      </div>

      <label className={`demo-input ${slices ? 'is-match' : 'is-miss'}`}>
        <PencilSimple size={18} aria-hidden="true" />
        <div className="demo-text">
          <div ref={overlay} aria-hidden="true">
            {slices ? slices.map((slice, index) => <span key={index} className={slice.part !== null && slice.part === active ? 'active' : ''}>{slice.text}</span>) : text}
          </div>
          <input value={text} onChange={(event) => setText(event.target.value)} onScroll={(event) => { overlay.current!.scrollLeft = event.currentTarget.scrollLeft }} maxLength={26} aria-label="Text to try" spellCheck={false} autoComplete="off" autoCapitalize="off" />
        </div>
        <span className="demo-result" role="status">
          {slices ? <Check size={16} weight="bold" /> : <X size={16} weight="bold" />}
          {slices ? 'Match' : 'No match'}
        </span>
      </label>

      <ol className="demo-parts" onMouseLeave={() => setHovered(null)}>
        {demo.parts.map(([source, meaning], index) => (
          <li key={index} className={active === index ? 'active' : ''} onMouseEnter={() => setHovered(index)} onClick={() => setHovered(index)}>
            <span className="demo-matched">{matched[index]}</span>
            <code>{source}</code>
            <span>{meaning}</span>
          </li>
        ))}
      </ol>

      <Link to="/expr/$id" params={{ id: demo.id }} className="demo-link">See how it works <ArrowRight size={15} weight="bold" /></Link>
    </section>
  )
}
