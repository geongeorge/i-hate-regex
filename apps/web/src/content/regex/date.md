There are three branches:

1. Days 29 to 31, in the months that have them
2. 29 February, only in leap years
3. Days 1 to 28, in any month

`(\/|-|\.)` captures the first separator, and `\1`, `\2`, `\3` and `\4` need the second one to be the same.

The leap year branch works from the digits: `0[48]|[2468][048]|[13579][26]` lists the two-digit endings that divide by 4, and the `00` part handles centuries such as 2000.
