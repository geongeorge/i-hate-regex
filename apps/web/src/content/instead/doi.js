// Accepts a bare DOI, a doi: prefix or a doi.org link.
export function normalizeDoi(input) {
  const doi = input.trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i, '')
  // DOIs ignore case, so lowercase them before comparing.
  return /^10\.\d{4,9}(?:\.\d+)*\/\S+$/.test(doi) ? doi.toLowerCase() : null
}
