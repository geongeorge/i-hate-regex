A Nano address identifies an account of the Nano (XNO) cryptocurrency. It is always **65** characters long: the prefix `nano_`, then **60** characters of Nano's own base32 alphabet. Older software writes the same address with the prefix `xrb_` (64 characters).

        nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3

The alphabet is `13456789abcdefghijkmnopqrstuwxyz`: lowercase only, and `0`, `2`, `l` and `v` are left out to avoid visual ambiguity. In a character class that is `[13-9a-km-uw-z]`.

The 60 characters hold a 256-bit public key followed by a 40-bit checksum. 52 characters carry 260 bits, so the key starts with 4 zero bits, which is why the first character after the prefix is always `1` or `3`.

`(nano|xrb)_` matches either prefix, `[13]` the first character, and `[13-9a-km-uw-z]{59}` the remaining 59. `^` and `$` make sure the text holds only the address.

The regex checks the shape only. To be sure an address has no typo, a wallet also verifies the checksum: the last 8 characters must equal the BLAKE2b hash (5 bytes) of the public key, with its bytes in reverse order.
