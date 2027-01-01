/// <reference types="vite/client" />
import { HeadContent, Link, Scripts, createRootRoute, redirect, useRouterState } from '@tanstack/react-router'
import { List, X } from '@phosphor-icons/react'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { ThemeToggle } from '~/components/ThemeToggle'
import { authClient } from '~/lib/auth-client'
import { getCanonicalRedirect } from '~/server/host'
import monoFont from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url'
import sansFont from '@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?url'
import appCss from '~/styles/app.css?url'
import { seo } from '~/utils/seo'

const themeScript = `(function(){try{var saved=localStorage.getItem('ihateregex:theme');var theme=saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=theme}catch(e){}})()`

const gaId = 'G-FNM708P0PE'
const gaInitScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`

export const Route = createRootRoute({
  beforeLoad: async ({ location }) => {
    if (typeof window !== 'undefined') return
    const target = await getCanonicalRedirect({
      data: { pathname: location.pathname, searchStr: location.searchStr },
    })
    if (target) throw redirect({ href: target, statusCode: 301 })
  },
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ...seo({
        title: 'iHateRegex — Understand, test, and share regex',
        description: 'A modern regular expression playground with live matching, visual railroad diagrams, rich notes, and easy sharing.',
        image: 'https://ihateregex.io/og/default.png',
      }),
    ],
    links: [
      { rel: 'preload', href: sansFont, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: monoFont, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
    scripts: import.meta.env.PROD
      ? [
          { src: `https://www.googletagmanager.com/gtag/js?id=${gaId}`, async: true },
          { children: gaInitScript },
        ]
      : [],
  }),
  shellComponent: RootDocument,
})

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { data: session, isPending } = authClient.useSession()

  async function logOut() {
    await authClient.signOut()
    window.location.assign('/')
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand" aria-label="iHateRegex home">
          <span>i<span className="brand-hate">Hate</span>Regex</span>
        </Link>

        <button className="mobile-menu-button" type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls="site-navigation">
          {open ? <X size={20} /> : <List size={20} />}
        </button>

        <nav id="site-navigation" className={open ? 'site-nav open' : 'site-nav'} aria-label="Primary navigation">
          <div className="nav-links">
            <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: 'active' }} onClick={() => setOpen(false)}>Library</Link>
            <Link to="/cheatsheet" activeProps={{ className: 'active' }} onClick={() => setOpen(false)}>Cheatsheet</Link>
            <Link to="/community" activeProps={{ className: 'active' }} onClick={() => setOpen(false)}>Community</Link>
            {session?.user && (
              <Link to="/me" activeProps={{ className: 'active' }} onClick={() => setOpen(false)}>My regexes</Link>
            )}
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            {!isPending && (session?.user ? (
              <button className="nav-auth" type="button" onClick={logOut} title={`Signed in as ${session.user.email}`}>Log out</button>
            ) : (
              <Link to="/auth" search={{ returnTo: '/me' }} className="nav-auth" onClick={() => setOpen(false)}>Log in</Link>
            ))}
            <Link to="/playground" className="nav-playground" onClick={() => setOpen(false)}>Playground</Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  const isEmbed = useRouterState({ select: (state) => state.location.pathname.startsWith('/embed/') })
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const firstPageView = useRef(true)

  useEffect(() => {
    if (firstPageView.current) {
      firstPageView.current = false
      return
    }
    const gtag = (window as Window & { gtag?: (...args: Array<unknown>) => void }).gtag
    gtag?.('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [pathname])
  return (
    <html lang="en" suppressHydrationWarning>
      <head><HeadContent /><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        {!isEmbed && <SiteHeader />}
        {children}
        {!isEmbed && (
          <footer className="site-footer">
            <p>Don’t just use it. Understand it.</p>
            <nav aria-label="Footer">
              <Link to="/changelog">Changelog</Link>
              <Link to="/feedback">Feature requests</Link>
              <a href="https://github.com/geongeorge/i-hate-regex" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://x.com/ihateregex" target="_blank" rel="noreferrer">X</a>
              <a href="https://geongeorge.com/" target="_blank" rel="noreferrer">geongeorge.com</a>
              <a href="https://superrelay.ai/?ref=ihateregex.io" target="_blank" rel="noopener">SuperRelay</a>
            </nav>
          </footer>
        )}
        <Scripts />
      </body>
    </html>
  )
}
