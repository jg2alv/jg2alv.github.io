---
summary: "Circuito em SystemVerilog que calcula o resto por cinco de uma leitura de sensor de quatro bits."
role: "Projetei e documentei individualmente a lógica combinacional e implementei o módulo SystemVerilog e o testbench de simulação."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

High Five transforma um problema aritmético compacto em um exercício completo de lógica digital: receber uma leitura de sensor de quatro bits e devolver seu resto módulo cinco em três bits. Mapeei as dezesseis combinações em uma tabela-verdade, derivei expressões booleanas canônicas e usei mapas de Karnaugh para documentar formas simplificadas de produto de somas e o diagrama de portas correspondente.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O módulo SystemVerilog expressa o mapeamento por uma tabela combinacional explícita com `case`. Também implementei um testbench que aplica leituras de sensor, monitora entradas e saídas e gera um arquivo VCD para inspeção das formas de onda.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Manter a especificação numérica, a representação booleana e o comportamento HDL consistentes foi central ao projeto. Trabalhar entre essas representações aprofundou minha compreensão de codificação binária, circuitos combinacionais e inspeção por simulação, conectando a álgebra de um circuito aos sinais que ele produz.
