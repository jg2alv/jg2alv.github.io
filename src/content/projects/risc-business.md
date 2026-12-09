---
title: RISC Business
summary: "RISC-V assembly procedures for array validation and nested inventory calculations."
period: "2025-01"
origin: academic
discipline: Organização de Computadores 1
disciplineTags:
  - oc1
technologyTags:
  - assembly
  - risc-v
role: Individually implemented the sequence-checking and inventory-total routines in RISC-V assembly.
repository: https://github.com/jg2alv/tp1-oc1
featured: false
order: 202501
visual: risc-assembly
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

RISC Business brings two familiar algorithms down to the instruction level. I implemented a RISC-V procedure that checks whether an integer array is strictly increasing, using word-sized memory access and conditional branches. It rejects equal or decreasing adjacent values and handles arrays with zero or one element without reading beyond their bounds.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

The second exercise calculates adjusted inventory totals through three nested procedures: summation, price adjustment, and an additional integer multiplier. Each routine saves and restores its return address on the stack, preserving the call sequence while the program traverses the price array.

<h2 id="en-results" aria-label="Results">./results</h2>

The main challenges were controlling array boundaries and maintaining correct returns across nested calls. Embedded verification harnesses compare returned values with expected results. The work strengthened my understanding of pointer arithmetic, argument registers, stack management, and the low-level responsibilities hidden by higher-level function calls.
