const reserved = new Set(['admin', 'api', 'login', 'root', 'support'])

export function checkUsername(input) {
  const name = input.trim().toLowerCase()
  // Same alphabet and length, but it must start and end with a letter or digit.
  if (!/^[a-z0-9][a-z0-9_-]{1,13}[a-z0-9]$/.test(name)) return 'invalid'
  if (reserved.has(name)) return 'reserved'
  return 'ok' // Next: insert it, and let a unique index decide if it is taken.
}
