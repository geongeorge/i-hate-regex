// Only accept keys from projects that exist.
export function findTickets(text, projects) {
  return [...text.matchAll(/\b([A-Z][A-Z0-9_]+)-[1-9]\d*\b/g)]
    .filter(([, project]) => projects.includes(project))
    .map(([ticket]) => ticket)
}
