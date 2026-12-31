import { type ReactNode, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import {
  ArrowLeft,
  CloudArrowUp,
  Copy,
  FloppyDisk,
  Globe,
  LockKey,
  PencilLine,
} from '@phosphor-icons/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { CopyButton } from './CopyButton'
import { ExpressionEditor } from './ExpressionEditor'
import { MatchPreview } from './MatchPreview'
import { RegexDiagram } from './RegexDiagram'
import { authClient } from '~/lib/auth-client'
import {
  createRegexDocument,
  createRegexSnapshot,
  publishRegexDocument,
  saveRegexDocument,
} from '~/server/regexes'
import type { RegexDraft } from '~/types/regex'

const draftStorageKey = 'ihateregex:pending-draft'

const flagOptions = [
  { value: 'g', label: 'find all' },
  { value: 'i', label: 'ignore case' },
  { value: 'm', label: 'line by line' },
  { value: 's', label: 'dot matches new lines' },
  { value: 'u', label: 'unicode' },
  { value: 'y', label: 'sticky' },
]

type Props = {
  initialDraft: RegexDraft
  documentId?: string
  mode?: 'editable' | 'library' | 'public'
  initiallyPublic?: boolean
  ownerName?: string
  sharePath?: string
  embedPath?: string
  /** Shown under the title. */
  intro?: ReactNode
  /** Shown below the diagram. */
  children?: ReactNode
}

export function RegexWorkbench({
  initialDraft,
  documentId,
  mode = 'editable',
  initiallyPublic = false,
  ownerName,
  sharePath,
  embedPath,
  intro,
  children,
}: Props) {
  const navigate = useNavigate()
  const { data: session } = authClient.useSession()
  const [draft, setDraft] = useState(initialDraft)
  const [savedDraft, setSavedDraft] = useState(initialDraft)
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [isPublic, setIsPublic] = useState(initiallyPublic)
  const [notice, setNotice] = useState<string | null>(null)
  const [notesMode, setNotesMode] = useState<'write' | 'preview'>(mode === 'editable' ? 'write' : 'preview')
  const [exprHover, setExprHover] = useState<{ start: number; end: number } | null>(null)
  const [diagramHover, setDiagramHover] = useState<{ start: number; end: number } | null>(null)
  const [selectionRequest, setSelectionRequest] = useState<{ start: number; end: number; at: number } | null>(null)
  const [remixing, setRemixing] = useState(false)
  const readOnly = mode !== 'editable' && !remixing
  // A remix is a fresh document: never write to the original's id.
  const ownDocumentId = mode === 'editable' ? documentId : undefined

  useEffect(() => {
    if (readOnly || documentId) return
    const pending = window.sessionStorage.getItem(draftStorageKey)
    if (!pending) return
    try {
      const restored = JSON.parse(pending) as RegexDraft
      setDraft(restored)
      setSavedDraft(initialDraft)
      setNotice('Draft restored after sign in')
      window.sessionStorage.removeItem(draftStorageKey)
    } catch {
      window.sessionStorage.removeItem(draftStorageKey)
    }
  }, [documentId, initialDraft, readOnly])

  const regexError = useMemo(() => {
    try {
      new RegExp(draft.pattern, draft.flags)
      return null
    } catch (cause) {
      return cause instanceof Error ? cause.message.replace(/^Invalid regular expression:\s*/, '') : 'Invalid expression'
    }
  }, [draft.pattern, draft.flags])

  const isDirty = JSON.stringify(draft) !== JSON.stringify(savedDraft)

  function patchDraft(patch: Partial<RegexDraft>) {
    // Trying out your own text isn't an edit, so the page stays as it is.
    const onlyTesting = Object.keys(patch).every((key) => key === 'testText')
    if (readOnly && !onlyTesting) {
      setRemixing(true)
      setNotice('Editing your own copy')
    } else if (!readOnly) {
      setNotice(null)
    }
    setDraft((current) => ({ ...current, ...patch }))
  }

  function toggleFlag(flag: string) {
    const next = draft.flags.includes(flag)
      ? draft.flags.replace(flag, '')
      : `${draft.flags}${flag}`
    patchDraft({ flags: next })
  }

  async function save() {
    if (regexError || saving || readOnly) return null

    if (!session?.user) {
      window.sessionStorage.setItem(draftStorageKey, JSON.stringify(draft))
      await navigate({ to: '/auth', search: { returnTo: '/playground' } })
      return null
    }

    setSaving(true)
    setNotice(null)

    try {
      if (ownDocumentId) {
        const saved = await saveRegexDocument({ data: { id: ownDocumentId, draft } })
        if (!saved) throw new Error('This regex is unavailable or belongs to another account')
        setSavedDraft(draft)
        setNotice('Saved privately')
        return saved
      }

      const created = await createRegexDocument({ data: draft })
      setSavedDraft(draft)
      await navigate({ to: '/r/$id', params: { id: created.id } })
      return created
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Could not save this regex')
      return null
    } finally {
      setSaving(false)
    }
  }

  async function togglePublished() {
    if (!ownDocumentId || publishing) return
    setPublishing(true)
    setNotice(null)
    try {
      if (isDirty) {
        const saved = await save()
        if (!saved) return
      }
      const updated = await publishRegexDocument({ data: { id: ownDocumentId, published: !isPublic } })
      if (!updated) throw new Error('This regex is unavailable or belongs to another account')
      setIsPublic(updated.isPublic)
      setNotice(updated.isPublic ? 'Published to the community' : 'Made private')
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Could not change visibility')
    } finally {
      setPublishing(false)
    }
  }

  async function remix() {
    window.sessionStorage.setItem(draftStorageKey, JSON.stringify({
      ...draft,
      title: `${draft.title} remix`,
    }))
    await navigate({ to: '/playground' })
  }

  async function copyPublicLink() {
    if (!documentId) return
    await navigator.clipboard.writeText(`${window.location.origin}${sharePath ?? `/community/${documentId}`}`)
    setNotice('Public link copied')
  }

  const [sharing, setSharing] = useState(false)

  async function shareSnapshot() {
    if (regexError || sharing) return
    setSharing(true)
    setNotice(null)
    try {
      const snapshot = await createRegexSnapshot({
        data: { ...draft, title: draft.title.trim() || 'Untitled regex' },
      })
      const url = `${window.location.origin}/s/${snapshot.id}`
      try {
        await navigator.clipboard.writeText(url)
        setNotice('Share link copied — anyone can open it')
      } catch {
        setNotice(`Share link ready: ${url}`)
      }
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Could not create a share link')
    } finally {
      setSharing(false)
    }
  }

  const accessLabel = remixing
    ? 'Your copy. The original won’t change.'
    : mode === 'library'
      ? null
      : mode === 'public'
        ? ownerName ? `Shared by ${ownerName}` : 'Shared regex'
        : ownDocumentId
          ? isPublic ? 'Published to the community' : 'Private'
          : null

  const isGuide = mode === 'library'

  const expressionPanel = (
    <section className={`panel expression-panel ${regexError ? 'has-error' : ''}`}>
      <div className="panel-heading">
        <h2>{isGuide ? 'The pattern' : 'Your pattern'}</h2>
        <div className="panel-tools">
          <CopyButton text={draft.pattern} label="Copy" title="Copy the pattern on its own" />
          <CopyButton text={`/${draft.pattern}/${draft.flags}`} label="Copy with flags" title="Copy as a JavaScript regex literal" />
        </div>
      </div>

      <div className="expression-input-row">
        <span className="regex-slash">/</span>
        <label htmlFor="regex-pattern" className="sr-only">Regular expression</label>
        <ExpressionEditor
          id="regex-pattern"
          value={draft.pattern}
          flags={draft.flags}
          invalid={Boolean(regexError)}
          onChange={(pattern) => patchDraft({ pattern })}
          externalRange={diagramHover}
          onTokenHover={setExprHover}
          selectionRequest={selectionRequest}
        />
        <span className="regex-slash">/</span>
        <span className="inline-flags">{draft.flags}</span>
      </div>

      {isGuide && <p className="panel-hint">Point at any part to see what it does.</p>}

      {!readOnly && <div className="flag-row" aria-label="Regular expression flags">
        {flagOptions.map((flag) => {
          const selected = draft.flags.includes(flag.value)
          return (
            <button
              key={flag.value}
              className={`flag-chip ${selected ? 'selected' : ''}`}
              type="button"
              onClick={() => toggleFlag(flag.value)}
              aria-pressed={selected}
              aria-label={`${flag.label} flag`}
            >
              <code>{flag.value}</code> {flag.label}
            </button>
          )
        })}
      </div>}
      {regexError && <p className="field-error">{regexError}</p>}
    </section>
  )

  const testPanel = (
    <MatchPreview
      title={isGuide ? 'Try it yourself' : 'Your text'}
      pattern={draft.pattern}
      flags={draft.flags}
      text={draft.testText}
      onChange={(testText) => patchDraft({ testText })}
      error={regexError}
    />
  )

  const diagramPanel = (
    <RegexDiagram
      pattern={draft.pattern}
      flags={draft.flags}
      error={regexError}
      embedPath={embedPath}
      hoverRange={exprHover}
      onNodeHover={setDiagramHover}
      onNodeSelect={(range) => setSelectionRequest({ ...range, at: Date.now() })}
    />
  )

  const notesPanel = (
    <section className="panel notes-panel">
      <div className="panel-heading notes-heading">
        <h2>{mode === 'library' ? 'How it works' : 'Notes'}</h2>
        {!readOnly && <div className="segmented-control" role="tablist" aria-label="Notes mode">
          <button type="button" className={notesMode === 'write' ? 'active' : ''} onClick={() => setNotesMode('write')} role="tab" aria-selected={notesMode === 'write'}>Write</button>
          <button type="button" className={notesMode === 'preview' ? 'active' : ''} onClick={() => setNotesMode('preview')} role="tab" aria-selected={notesMode === 'preview'}>Preview</button>
        </div>}
      </div>

      {notesMode === 'write' ? (
        <textarea className="notes-editor" aria-label="Notes" value={draft.notes} onChange={(event) => patchDraft({ notes: event.target.value })} placeholder="What does this pattern do? Leave a note for later." spellCheck />
      ) : (
        <article className="markdown-preview">
          {draft.notes ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{draft.notes}</ReactMarkdown> : <p className="empty-note">No notes were added for this expression.</p>}
        </article>
      )}

      {notesMode === 'write' && <div className="notes-footer">You can use Markdown.</div>}
    </section>
  )

  return (
    <main className={`workbench-shell ${isGuide ? 'guide' : ''} ${readOnly ? 'readonly-workbench' : ''}`}>
      {isGuide && <Link to="/" className="back-link"><ArrowLeft size={16} weight="bold" /> All patterns</Link>}
      <header className="workbench-header">
        <div className="title-field-wrap">
          {readOnly ? (
            <h1 className="workbench-title">{draft.title}</h1>
          ) : (
            <>
              <label htmlFor="regex-title" className="sr-only">Regex title</label>
              <input
                id="regex-title"
                className="title-field"
                value={draft.title}
                onChange={(event) => patchDraft({ title: event.target.value })}
                placeholder="Untitled regex"
              />
            </>
          )}
          {accessLabel && <p className="access-label">{accessLabel}</p>}
          {intro}
        </div>

        <div className="save-cluster">
          {readOnly ? (
            <>
              {notice && <span className="save-state" role="status">{notice}</span>}
              {mode === 'public' && <button className="button ghost-button" type="button" onClick={copyPublicLink}><Copy size={16} /> Copy link</button>}
              <button className="button ghost-button" type="button" onClick={remix}><PencilLine size={16} /> Change this pattern</button>
            </>
          ) : (
            <>
              <span className={`save-state ${isDirty ? 'dirty' : ''}`} role="status" aria-live="polite">
                {notice ?? (isDirty ? 'Unsaved changes' : ownDocumentId ? 'Saved' : '')}
              </span>
              <button className="button ghost-button" type="button" onClick={shareSnapshot} disabled={Boolean(regexError) || sharing} title="Copy a read-only link to this regex — no account needed">
                <Copy size={16} /> {sharing ? 'Creating link…' : 'Share link'}
              </button>
              {ownDocumentId && isPublic && (
                <Link className="button ghost-button" to="/community/$id" params={{ id: ownDocumentId }}><Globe size={16} /> Public page</Link>
              )}
              {ownDocumentId && (
                <button className="button ghost-button" type="button" onClick={togglePublished} disabled={publishing}>
                  {isPublic ? <LockKey size={16} /> : <Globe size={16} />}
                  {publishing ? 'Updating…' : isPublic ? 'Unpublish' : 'Publish'}
                </button>
              )}
              <button
                className="button primary-button"
                type="button"
                onClick={save}
                disabled={Boolean(regexError) || saving || (!isDirty && Boolean(ownDocumentId))}
              >
                {saving ? <CloudArrowUp className="spin" size={16} /> : <FloppyDisk size={16} />}
                {saving ? 'Saving…' : ownDocumentId ? 'Save' : session?.user ? 'Save privately' : 'Log in to save'}
              </button>
            </>
          )}
        </div>
      </header>

      {isGuide ? (
        <div className="guide-body">
          {expressionPanel}
          {testPanel}
          {notesPanel}
          {diagramPanel}
          {children}
        </div>
      ) : (
        <div className="workbench-grid">
          <div className="workbench-primary">
            {expressionPanel}
            {testPanel}
            {diagramPanel}
          </div>
          <aside className="workbench-aside">{notesPanel}</aside>
        </div>
      )}
    </main>
  )
}
