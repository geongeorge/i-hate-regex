- `[\+]?` is an optional plus sign.
- `[(]?[0-9]{3}[)]?` is three digits, with an optional bracket on each side.
- `[-\s\.]?` is an optional hyphen, space or dot.
- `[0-9]{3}` and `[0-9]{4,6}` are the remaining digits.

Each bracket is optional on its own, so the pattern can’t check that they come in pairs.
