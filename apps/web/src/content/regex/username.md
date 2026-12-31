- `[a-z0-9_-]` allows lowercase letters, digits, underscores and hyphens. The hyphen comes last so it means a literal hyphen, not a range.
- `{3,15}` sets the length.
- `^` and `$` make the rule apply to the whole line. Without them, `john doe` would pass because `john` does.

To change the length limits, edit `{3,15}`.
