- `10\.\d{4,5}` is the prefix. Every DOI starts with `10.`, and the number after it identifies the publisher.
- `\/[\S]+` is a slash and the publisher’s own ID, which can be anything except spaces.
- `[^;,.\s]` makes sure the last character isn’t punctuation.

A DOI is a permanent ID for a paper or dataset. Put `https://doi.org/` in front of it to get a working link.
