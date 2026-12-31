E.164 is the international standard for phone numbers: a plus sign, a country code, then the rest of the number, with no spaces.

- `^\+` is the plus sign.
- `[1-9]` is the first digit of the country code.
- `\d{1,14}` is the remaining digits, for 15 at most.
