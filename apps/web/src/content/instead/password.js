// `breached` stands in for a real list, such as the Pwned Passwords API.
export function passwordProblem(password, breached) {
  if ([...password].length < 15) return 'Use at least 15 characters'
  if (breached.includes(password)) return 'This password has appeared in a breach'
  return null
}
