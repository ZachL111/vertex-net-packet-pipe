# Review Journal

The cases below are the review handles I would use before changing the implementation.

The local checks classify each case as `ship`, `watch`, or `hold`. That gives the project a small review vocabulary that matches its networking focus without claiming live deployment or external usage.

## Cases

- `baseline`: `packet span`, score 179, lane `ship`
- `stress`: `retry pressure`, score 192, lane `ship`
- `edge`: `route drift`, score 159, lane `ship`
- `recovery`: `socket risk`, score 114, lane `watch`
- `stale`: `packet span`, score 175, lane `ship`

## Note

The useful failure mode here is a wrong decision on a named case, not a vague style disagreement.
