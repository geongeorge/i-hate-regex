Regex can’t compare numbers, so the range is built from pieces:

- `6553[0-5]` is 65530 to 65535
- `655[0-2][0-9]`, `65[0-4][0-9]{2}` and `6[0-4][0-9]{3}` cover 60000 to 65529
- `[1-5][0-9]{4}` is 10000 to 59999
- `[0-9]{1,4}` is 0 to 9999

The remaining branch, `[0-5]{0,5}`, isn’t needed. It’s the one that lets the empty string through.
