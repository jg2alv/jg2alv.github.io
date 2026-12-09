---
title: High Five
summary: "SystemVerilog circuit that computes a four-bit sensor reading modulo five."
period: "2024-02"
origin: academic
discipline: Introdução aos Sistemas Lógicos
disciplineTags:
  - isl
technologyTags:
  - verilog
role: Individually designed and documented the combinational logic and implemented the SystemVerilog module and simulation testbench.
repository: https://github.com/jg2alv/tp1-isl
featured: false
order: 202402
visual: modulo-five
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

High Five turns a compact arithmetic problem into a complete digital-logic exercise: accept a four-bit sensor reading and return its remainder modulo five as a three-bit value. I mapped all sixteen input combinations in a truth table, derived canonical Boolean expressions, and used Karnaugh maps to document simplified product-of-sums forms and the corresponding gate diagram.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

The SystemVerilog module expresses that mapping through an explicit combinational case table. I also implemented a testbench that applies sensor readings, monitors input and output values, and generates a VCD file for waveform inspection.

<h2 id="en-results" aria-label="Results">./results</h2>

Keeping the numerical specification, the Boolean representation, and the HDL behavior consistent was central to the design. Working across these representations strengthened my understanding of binary encoding, combinational circuits, and simulation-based inspection—connecting the algebra behind a circuit to the signals it produces.
