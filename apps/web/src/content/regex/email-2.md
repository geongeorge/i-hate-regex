The part before the `@` is one of:

- dot-separated runs of characters that aren’t brackets, commas, spaces and so on
- `(".+")`, which is anything inside double quotes

The part after it is one of:

- an IP address in square brackets
- `([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}`, which is one or more labels followed by an ending of two letters or more
