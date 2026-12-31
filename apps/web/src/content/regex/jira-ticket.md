- `[A-Z]{2,}` is the project key: two or more capital letters.
- `-\d+` is a hyphen and the issue number.

There are no anchors, so it finds keys anywhere in the text. With the `g` flag you get all of them.
