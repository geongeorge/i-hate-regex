Each `(?=...)` is a lookahead. It checks that something appears later in the text without moving forward, so all four checks start from the beginning.

- `(?=.*?[A-Z])` needs an uppercase letter
- `(?=.*?[a-z])` needs a lowercase letter
- `(?=.*?[0-9])` needs a digit
- `(?=.*?[#?!@$ %^&*-])` needs one of these special characters, or a space
- `.{8,}` then matches the password itself, 8 characters or more

To drop a rule, delete its lookahead.
