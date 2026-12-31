import { createFileRoute, Link } from '@tanstack/react-router'
import { type FormEvent, useState } from 'react'
import { z } from 'zod'
import { authClient } from '~/lib/auth-client'

const searchSchema = z.object({
  returnTo: z.string().optional().transform((value) => value?.startsWith('/') && !value.startsWith('//') ? value : '/me'),
})

export const Route = createFileRoute('/auth')({
  validateSearch: (search) => searchSchema.parse(search),
  component: AuthPage,
})

function AuthPage() {
  const { returnTo } = Route.useSearch()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)
  const [resent, setResent] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    const result = mode === 'signup'
      ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
      : await authClient.signIn.email({ email: email.trim(), password })

    if (result.error) {
      if (result.error.code === 'EMAIL_NOT_VERIFIED') {
        setPendingEmail(email.trim())
        setSubmitting(false)
        return
      }
      setError(result.error.message ?? 'Authentication failed')
      setSubmitting(false)
      return
    }

    if (mode === 'signup') {
      setPendingEmail(email.trim())
      setSubmitting(false)
      return
    }

    window.location.assign(returnTo)
  }

  async function resendVerification() {
    if (!pendingEmail || submitting) return
    setSubmitting(true)
    const result = await authClient.sendVerificationEmail({ email: pendingEmail, callbackURL: returnTo })
    setSubmitting(false)
    if (result.error) {
      setError(result.error.message ?? 'Could not resend the email')
      return
    }
    setResent(true)
  }

  if (pendingEmail) {
    return (
      <main className="auth-page">
        <section className="auth-card verify-card">
          <h1>Check your inbox</h1>
          <p>
            We sent a verification link to <strong>{pendingEmail}</strong>.
            Open it within an hour to finish creating your account.
          </p>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="button auth-submit" type="button" onClick={resendVerification} disabled={submitting || resent}>
            {resent ? 'Email sent again' : submitting ? 'One moment…' : 'Resend the email'}
          </button>
          <button className="auth-backlink" type="button" onClick={() => { setPendingEmail(null); setResent(false); setError(null) }}>
            Use a different email
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>{mode === 'login' ? 'Welcome back' : 'Create an account'}</h1>
        <p>{mode === 'login' ? 'Log in to save your regexes and share them.' : 'Your regexes stay private unless you publish them.'}</p>
        <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(null) }}>Log in</button>
          <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setError(null) }}>Create account</button>
        </div>
        <form onSubmit={submit} className="auth-form">
          {mode === 'signup' && (
            <label><span>Display name</span><input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={80} autoComplete="name" placeholder="Ada" /></label>
          )}
          <label><span>Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" placeholder="you@example.com" /></label>
          <label><span>Password</span><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} maxLength={128} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="At least 8 characters" /></label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="button auth-submit" type="submit" disabled={submitting}>
            {submitting ? 'One moment…' : mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>
        <Link to="/" className="auth-backlink">Continue without an account</Link>
      </section>
    </main>
  )
}
