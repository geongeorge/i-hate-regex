A UUID is 128 bits, written as 32 hex digits in groups of 8, 4, 4, 4 and 12.

`[0-9a-fA-F]` is one hex digit and the number in braces is the size of the group. A hex digit followed by a hyphen already forms a word boundary, so there’s no need for an extra `\b` before the hyphen.
