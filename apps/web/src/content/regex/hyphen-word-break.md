- `[a-zA-Z]` is the last letter before the break.
- `[\-]$` is a hyphen at the end of a line. This needs the `m` flag.
- `[\n]` is the line break.
- `[a-zA-Z]` is the first letter on the next line.

The match includes a letter on each side. To join words with a replace, capture those letters and put them back.
