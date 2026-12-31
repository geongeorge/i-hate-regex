A GSTIN is the 15-character tax number of an Indian business. It contains the owner’s PAN (Permanent Account Number).

- `([0][1-9]|[1-2][0-9]|[3][0-5])` is the state code, from 01 to 35.
- `([a-zA-Z]{5}[0-9]{4}[a-zA-Z]{1})` is the PAN: five letters, four digits and a letter. **This is group 2.**
- `([1-9a-zA-Z]{1}[zZ]{1}[0-9a-zA-Z]{1})` is the registration number, the letter Z and a check character.
