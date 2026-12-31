- `[a-fA-F0-9]{2}` is the first pair of hex digits.
- `(:[a-fA-F0-9]{2}){5}` is a colon and another pair, five times.

To accept dashes too, capture the first separator and reuse it: `^[a-fA-F0-9]{2}([:-])(?:[a-fA-F0-9]{2}\1){4}[a-fA-F0-9]{2}$`. The `\1` stops it from accepting a mix of both.
