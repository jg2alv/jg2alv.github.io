---
summary: "Buscador de voos em C++ com índices AVL, filtros e resultados ordenados."
role: "Implementei individualmente o modelo de voos, os índices AVL, o analisador de consultas, as listas encadeadas e o algoritmo de ordenação dos resultados."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Escolher um voo envolve mais do que encontrar a menor tarifa. Flight Club transforma combinações de rota, preço, disponibilidade e tempo de viagem em uma lista ordenada, com prioridades de preço, duração e escalas definidas separadamente em cada consulta.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Implementei o fluxo de busca em C++ com oito índices AVL de atributos e uma coleção compartilhada de registros de voos. Listas encadeadas agrupam registros com o mesmo valor de atributo, e um analisador próprio divide consultas conjuntivas em cláusulas de comparação. Os candidatos são recuperados pelos índices e verificados contra cada cláusula antes que um QuickSort próprio ordene seus ponteiros conforme a classificação solicitada.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Integrar o fluxo exigiu regras consistentes de comparação para texto, campos numéricos, filtragem e desempate, além de coordenar vários índices sem duplicar os voos subjacentes. O projeto aprofundou minha compreensão de árvores balanceadas, processamento de consultas e ordenação multicritério, conectando estruturas de baixo nível a uma busca completa com restrições definidas pelo usuário.
