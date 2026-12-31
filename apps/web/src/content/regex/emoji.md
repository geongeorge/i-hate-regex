JavaScript stores most emoji as two code units, called a surrogate pair. This pattern was written before regex could handle them as one character, so it spells out the halves:

- `\ud83c[\ud000-\udfff]` and the two like it match a first half followed by a second half
- `[\u2000-\u3300]` covers older symbols that fit in one code unit, along with a lot of other characters
- `\u00a9` and `\u00ae` are © and ®
