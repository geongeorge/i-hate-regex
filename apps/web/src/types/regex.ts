export type RegexDraft = {
  title: string
  pattern: string
  flags: string
  testText: string
  notes: string
}

export type RegexDocument = RegexDraft & {
  id: string
  isPublic: boolean
  ownerName?: string
  publishedAt?: string
  createdAt: string
  updatedAt: string
}

export type CatalogEntry = {
  id: string
  title: string
  tagline: string
  category: string
  /** A short string the regex matches, shown on the home page. */
  example: string
  description: string
  regex: string
  flag: string
  matchText: Array<string>
  cheatRegex: Array<string>
  embedHeight: number
  tags: Array<string>
}

export type PatternClaim = {
  text: string
  match: boolean
  /** What the regex matches, when that isn't the whole text. */
  finds?: string
  note: string
}

export type PatternDetail = {
  verdict: string
  cases: Array<PatternClaim>
  failures: Array<PatternClaim>
  instead: {
    title: string
    body: string
    tests: Array<{ args: Array<unknown>; returns: unknown }>
  }
}
