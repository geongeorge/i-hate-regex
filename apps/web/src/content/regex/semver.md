- `(0|[1-9]\d*)` is a number with no leading zero. It appears three times, for major, minor and patch.
- `(?:-(...))?` is the optional pre-release part, such as `-rc.1`.
- `(?:\+(...))?` is the optional build metadata, such as `+build.5`.

The capture groups give you major, minor, patch, pre-release and build, in that order.
