# Vertex Net Packet Pipe Walkthrough

This walk-through keeps the domain vocabulary close to the data instead of burying it in prose.

| Case | Focus | Score | Lane |
| --- | --- | ---: | --- |
| baseline | packet span | 179 | ship |
| stress | retry pressure | 192 | ship |
| edge | route drift | 159 | ship |
| recovery | socket risk | 114 | watch |
| stale | packet span | 175 | ship |

Start with `stress` and `recovery`. They create the widest contrast in this repository's fixture set, which makes them better review anchors than the middle cases.

If `recovery` becomes less cautious without a clear reason, I would inspect the drag input first.
