---
title: "Darwin's Math"
summary: "Python framework that evolves mathematical expressions through symbolic regression."
period: "2026-02"
origin: academic
discipline: Computação Natural
disciplineTags:
  - compnat
technologyTags:
  - python
  - numpy
  - matplotlib
  - pytest
role: "Implemented the GP framework, selection methods, genetic operators, and experimental tooling."
repository: https://github.com/jg2alv/tp1-compnat
featured: false
order: 202602
visual: genetic-programming
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

Darwin's Math treats equation discovery as an evolutionary search. I built a Python framework for symbolic regression, representing mathematical expressions as immutable trees and scoring them with RMSE. The same implementation works with two synthetic datasets and a concrete compressive-strength dataset.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

I implemented ramped half-and-half initialization, subtree crossover and mutation, elitism, and three parent-selection strategies: roulette, tournament, and epsilon-lexicase. The last uses case-level errors and a median-absolute-deviation threshold, allowing selection to respond to performance on individual training examples rather than only a single aggregate score.

<h2 id="en-results" aria-label="Results">./results</h2>

Keeping the search numerically stable and the experiments interpretable required protected arithmetic, depth limits, and separate tracking of structural duplicates, tree growth, and operator outcomes. I also built seeded experiment and reporting commands that preserve configurations, log each generation, and evaluate the best training expression on held-out test data. The work connected evolutionary search with parameter sensitivity, reproducibility, and the distinction between training fit and generalization.
