- `[^@ \t\r\n]+` is one or more characters that aren’t an `@`, a space, a tab or a line break. It’s used for the name, the domain and the ending.
- `@` and `\.` are the two characters every ordinary address has.

There are no anchors, so this finds addresses inside longer text. To validate a form field, wrap it in `^` and `$`.
