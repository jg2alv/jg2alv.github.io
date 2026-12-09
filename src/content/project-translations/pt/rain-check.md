---
summary: "Ferramenta de grafos em Python para encontrar rotas entre abrigos e abrigos críticos em um festival."
role: "Implementei a modelagem geométrica do grafo, a busca em largura e a detecção de pontos de articulação."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Rain Check transforma um festival sob tempestade em um problema de grafos. Construí uma aplicação Python de linha de comando que modela abrigos circulares como vértices e conecta abrigos sobrepostos ou tangentes, permitindo deslocamentos sem sair da cobertura. Uma lista de adjacência separa o modelo geométrico dos algoritmos de análise.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Implementei busca em largura para encontrar o mínimo de transições entre abrigos de duas pessoas e identificar regiões conectadas. Uma busca em profundidade com tempos de descoberta e valores low-link de Tarjan identifica pontos de articulação: abrigos cuja remoção desconecta áreas antes acessíveis. Uma rotina de BFS em duas passagens também estima distâncias em cada componente.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

A parte mais exigente foi identificar abrigos críticos considerando regiões desconectadas e o caso especial da raiz da DFS. O trabalho reforçou minha compreensão de modelagem de grafos, invariantes de percurso e análise de conectividade. O relatório relaciona as escolhas algorítmicas a seus custos de tempo e espaço.
