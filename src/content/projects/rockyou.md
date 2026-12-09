---
title: rockyou
summary: "Python experiment for exhaustive string generation and resource estimation."
period: "2021-01"
origin: personal
technologyTags:
  - python
  - cli
role: ""
repository: https://github.com/jg2alv/rockyou
featured: false
order: 202101
visual: combination-tree
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

rockyou explores how quickly a small alphabet becomes a large search space. I implemented a Python generator that enumerates Cartesian products over an inclusive range of lengths, with separate command-line controls for alphabet selection and output formatting.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

The core uses itertools.product to yield character tuples lazily. A formatting layer joins them into strings with optional prefixes, suffixes, and separators, while an estimator computes combination counts, approximates output size, and extrapolates generation time from a temporary local sample.

<h2 id="en-results" aria-label="Results">./results</h2>

The central lesson was that a compact generator does not make an exponential workload inexpensive. The project connected generator functions, combinatorial counting, and practical file-output costs, including the gap between an estimate and a measured benchmark. The current CLI has a length-validation typo that prevents normal use, and its writer still adds avoidable memory overhead.
