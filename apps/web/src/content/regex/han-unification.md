Han unification is Unicode’s decision to give shared Chinese, Japanese and Korean characters a single code each. Text in these characters alone doesn’t tell you which of the languages it is.

The pattern tries to list each Unicode block that holds them. `\u4E00-\u9FFF` is the main one and has nearly all the characters in everyday use.

For characters above `\uFFFF`, the pattern uses braces and the `u` flag. For example, `\u{20000}` matches 𠀀. Without the braces, JavaScript reads `\u20000` as `\u2000` followed by a literal zero.
