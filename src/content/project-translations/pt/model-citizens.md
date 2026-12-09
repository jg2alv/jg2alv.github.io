---
summary: "Cinco modelos de otimização para empacotamento, produção e grafos com Julia e JuMP."
role: "Formulei e implementei cinco modelos de otimização com Julia, JuMP e Gurobi."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Model Citizens transforma cinco problemas de otimização em modelos matemáticos executáveis. Com Julia, JuMP e Gurobi, formulei empacotamento em recipientes, clique máxima, planejamento da produção com atrasos, coloração mínima de grafos e coloração acromática. Os problemas compartilham um solver, mas exigem definições diferentes de variáveis, restrições e objetivos.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O desafio de modelagem é preservar o significado de cada decisão: atribuição e capacidade no empacotamento, adjacência mútua nas cliques, balanços de estoque e atrasos na produção e compatibilidade entre cores de vértices. A coloração acromática acrescenta a exigência de que todo par de cores usadas apareça nos extremos de alguma aresta.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O projeto conecta formulação matemática e implementação, da leitura das instâncias à obtenção e interpretação dos valores objetivos. Ele evidencia por que a utilidade de um solver depende da qualidade do modelo que recebe.
