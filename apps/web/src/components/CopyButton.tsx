import { Check, Copy } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'

type Props = {
  text: string
  label: string
  title?: string
}

export function CopyButton({ text, label, title }: Props) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = window.setTimeout(() => setStatus('idle'), 2000)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <button className="panel-action" type="button" onClick={copy} title={title}>
      {status === 'copied' ? <Check size={14} /> : <Copy size={14} />}
      <span aria-live="polite">{status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : label}</span>
    </button>
  )
}
