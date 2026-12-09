---
summary: "Experimentos em Python que comparam algoritmos de agrupamento k-center com K-Means."
role: "Implementei os algoritmos de agrupamento, as métricas de distância e o fluxo de avaliação experimental."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Implementei duas abordagens de agrupamento por k-centros em Python: seleção de centros pelo mais distante e refinamento por intervalos do raio de cobertura. Ambas trabalham com matrizes de distância pré-calculadas. Também construí funções de distância de Minkowski e Mahalanobis a partir das definições matemáticas com NumPy e integrei o K-Means do scikit-learn como referência de comparação.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O fluxo experimental combina conjuntos sintéticos com dez bases reais da UCI. Ele gera diferentes formatos de grupos e níveis de sobreposição, normaliza atributos numéricos e faz subamostragem de bases grandes para limitar o tamanho das matrizes completas de distância. Para cada configuração, registra raio de agrupamento, silhueta, índice de Rand ajustado e tempo em execuções repetidas, exportando médias e desvios-padrão agregados.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Um desafio central foi comparar métodos que otimizam objetivos diferentes sem reduzir a qualidade a uma única medida. Variar métricas de distância e tolerâncias de refinamento conectou algoritmos de aproximação à avaliação empírica; administrar o armazenamento quadrático das matrizes evidenciou o custo prático das escolhas algorítmicas.
