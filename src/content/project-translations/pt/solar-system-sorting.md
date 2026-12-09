---
summary: "Programa em C que ordena sistemas solares usando registros astronômicos hierárquicos e critérios de desempate."
role: "Implementei individualmente o leitor hierárquico, o modelo de dados, a comparação multicritério e a ordenação recursiva in-place."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Escolher quais sistemas solares explorar primeiro se torna um exercício de modelagem e projeto de algoritmos. Construí um programa C que lê registros astronômicos e classifica sistemas por seis critérios ordenados, do raio da estrela ao momento da descoberta. Cada regra só se aplica quando os critérios anteriores empatam, transformando um requisito narrativo em uma estratégia precisa de comparação.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Representei sistemas, planetas e luas com estruturas aninhadas e vetores alocados dinamicamente e implementei o leitor de arquivos, as rotinas de métricas planetárias e lunares e um comparador específico. A ordenação usa particionamento recursivo e reorganiza os registros em torno de um pivô no próprio vetor, sem duplicar os dados aninhados.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O desafio foi manter a hierarquia, as regras de comparação e os limites recursivos consistentes. O trabalho conectou ponteiros e alocação dinâmica ao raciocínio de divisão e conquista; arquivos de entrada e saída esperada forneceram cenários concretos para examinar desempates. Também mostrou como a representação de dados e o recálculo de métricas influenciam o custo prático de uma ordenação.
