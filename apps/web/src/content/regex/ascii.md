Inside square brackets, a hyphen between two characters means a range. The range `[ -~]` starts at space (code 32) and ends at tilde (code 126), which covers every printable ASCII character.

To match everything else, negate it: `[^ -~]`.
