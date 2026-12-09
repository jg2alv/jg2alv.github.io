---
summary: "Framework em Python que evolui expressões matemáticas por regressão simbólica."
role: "Implementei o framework de programação genética, os métodos de seleção, os operadores genéticos e as ferramentas experimentais."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Darwin's Math trata a descoberta de equações como uma busca evolutiva. Construí um framework Python de regressão simbólica que representa expressões matemáticas como árvores imutáveis e as avalia com RMSE. A mesma implementação trabalha com duas bases sintéticas e uma base de resistência à compressão do concreto.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Implementei inicialização ramped half-and-half, cruzamento e mutação de subárvores, elitismo e três estratégias de seleção de pais: roleta, torneio e epsilon-lexicase. A última usa erros por caso e um limiar baseado no desvio absoluto mediano, permitindo que a seleção responda ao desempenho em exemplos individuais, além de uma medida agregada.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Manter a busca numericamente estável e os experimentos interpretáveis exigiu aritmética protegida, limites de profundidade e acompanhamento separado de duplicatas estruturais, crescimento das árvores e resultados dos operadores. Também construí comandos de experimentação e relatório com sementes que preservam configurações, registram cada geração e avaliam a melhor expressão do treinamento em dados de teste separados. O trabalho conectou busca evolutiva, sensibilidade a parâmetros, reprodutibilidade e a diferença entre ajuste no treinamento e generalização.
