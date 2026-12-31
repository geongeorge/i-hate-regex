// Build the slug yourself instead of rejecting what people type.
export function slugify(title) {
  return title
    .normalize('NFKD')
    .replace(/\p{M}/gu, '') // é became e + accent; drop the accent
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') // May be empty: fall back to an ID.
}
