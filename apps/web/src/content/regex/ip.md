Regex can’t compare numbers, so 0 to 255 is spelled out by digit:

- `25[0-5]` is 250 to 255
- `2[0-4][0-9]` is 200 to 249
- `[01]?[0-9][0-9]?` is 0 to 199

The first number uses that list once. The group `(\.(...)){3}` then repeats a dot and a number three times. `\b` stops a match from starting in the middle of a longer number, but nothing guards the end.
