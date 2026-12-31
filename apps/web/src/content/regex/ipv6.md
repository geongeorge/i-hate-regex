An IPv6 address is eight groups of up to four hex digits. One run of zero groups can be shortened to `::`.

Regex can’t count how many groups `::` replaced, so this pattern has one branch for each place it can appear. The last branches cover link-local addresses with a zone (`fe80::%eth0`) and addresses that end in IPv4 form (`::ffff:192.0.2.1`).

The branches are tried from left to right and the first one that fits wins, even if a later one would match more.
