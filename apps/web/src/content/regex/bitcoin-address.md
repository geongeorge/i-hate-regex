- `(bc1|[13])` is the prefix. `1` and `3` are the older formats, and `bc1` covers SegWit and Taproot.
- `[a-zA-HJ-NP-Z0-9]{25,39}` is the rest. It leaves out capital `I` and `O`, which look like 1 and 0.

The two address families use different alphabets. The older one has no `0` or lowercase `l`, and the `bc1` one has no `1`, `b`, `i` or `o` after its prefix. This pattern uses one class for both, so it’s looser than either.
