import { ArrowLeft, House } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export function NotFound({ children }: { children?: ReactNode }) {
  return (
    <main className="system-page">
      <div className="system-card" role="alert">
        <div>
          <h1>This page has gone on holiday</h1>
          <div className="system-message">{children || <p>It may have been moved, deleted or made private.</p>}</div>
          <div className="system-actions">
            <button className="button ghost-button" type="button" onClick={() => window.history.back()}><ArrowLeft size={16} /> Go back</button>
            <Link to="/" className="button primary-button"><House size={16} /> Home</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
