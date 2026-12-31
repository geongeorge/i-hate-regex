Han unification is Unicode’s decision to give shared Chinese, Japanese and Korean characters a single code each. Text in these characters alone doesn’t tell you which of the languages it is.

The pattern tries to list each Unicode block that holds them. `\u4E00-\u9FFF` is the main one and has nearly all the characters in everyday use.

Blocks above `\uFFFF` have five-digit codes. JavaScript only reads those when they are written as `\u{20000}` with the `u` flag.
