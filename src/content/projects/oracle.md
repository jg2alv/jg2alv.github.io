---
title: oracle
summary: "Python experiment that generates pixel combinations and estimates image counts and storage."
period: "2021-01"
origin: personal
technologyTags:
  - python
  - cli
role: ""
repository: https://github.com/jg2alv/oracle
featured: false
order: 202101
visual: pixel-combinations
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

oracle turns a tiny pixel grid into a combinatorics experiment. I built a Python generator that constructs Pillow images from Cartesian products of pixel colors, supporting full RGB values or a two-color black-and-white palette.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

A separate counting function calculates the palette size raised to the number of pixels. The storage estimator creates three sample JPEGs and scales their average encoded size by that theoretical count, while the generation path saves images under UUID-based filenames.

<h2 id="en-results" aria-label="Results">./results</h2>

The key lesson was separating a theoretical search space from a practical representation of it. Small increases in grid size cause exponential growth, while JPEG compression makes exact pixel enumeration different from generating distinct saved files. The prototype also exposes implementation limits in rectangular-grid indexing and output-directory initialization, keeping its useful scope centered on tiny square-grid experiments.
