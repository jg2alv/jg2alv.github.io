---
summary: "Resolvedor de corte mínimo em Python para calcular o custo de defender uma capital."
role: "Modelei a defesa da grade como uma rede de fluxo e implementei capacidades residuais e busca de caminhos aumentantes."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Royal Cut transforma a defesa de um reino em um cálculo de corte mínimo: determinar o menor número de soldados que bloqueia todas as rotas da fronteira do mapa até a capital. Implementei o solver em Python, representando terrenos transitáveis como um grafo dirigido e excluindo montanhas intransponíveis.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O desafio central foi representar o custo de defender uma posição, além de simplesmente bloquear uma estrada. Dividi cada célula transitável em vértices de entrada e saída, ligados por uma aresta cuja capacidade representa a quantidade de tropas necessária. Conexões de capacidade infinita preservam o movimento entre células vizinhas, e uma superorigem representa invasões pela fronteira.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Implementei uma rotina Ford–Fulkerson baseada em BFS, com arestas reversas e capacidades residuais atualizadas dinamicamente. Trabalhar com identificadores de vértices, conexões e caminhos aumentantes aprofundou minha compreensão de como o fluxo máximo certifica o corte mínimo. O relatório explica a redução e analisa tempo e memória, conectando a implementação ao princípio de otimização que fundamenta o resultado.
