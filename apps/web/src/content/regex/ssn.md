The `(?!...)` parts are negative lookaheads. Each one rejects a value before the digits are matched:

- `(?!0{3})(?!6{3})[0-8]\d{2}` is the first group: not 000, not 666 and not 900 to 999
- `(?!0{2})\d{2}` is the second group: not 00
- `(?!0{4})\d{4}` is the last group: not 0000
