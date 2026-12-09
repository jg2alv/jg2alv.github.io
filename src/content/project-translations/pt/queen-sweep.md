---
summary: "Comparação em Python de rotas ótimas e gulosas de captura da rainha em tabuleiros com obstáculos."
role: "Implementei buscas de distância para movimentos da rainha, programação dinâmica sobre subconjuntos e uma heurística de peão mais próximo."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Capturar todos os peões com uma rainha vira um problema de rotas quando obstáculos alteram o tabuleiro. Implementei duas abordagens em Python: uma estratégia de programação dinâmica que encontra uma ordem de captura com o mínimo de movimentos e uma alternativa gulosa que escolhe repetidamente o peão restante mais próximo.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Na programação dinâmica, buscas em largura calculam distâncias entre a rainha e os peões. Uma recorrência de Held–Karp usa máscaras de bits para representar alvos visitados e avaliar sequências sem enumerar todas as permutações. A implementação gulosa constrói um grafo explícito de movimentos da rainha e usa buscas em largura sucessivas para escolher o próximo alvo.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Separar movimento no tabuleiro e otimização sobre subconjuntos foi o desafio central. O relatório compara as duas abordagens em oito casos, discutindo tempo e qualidade das soluções. O trabalho conectou modelagem de grafos, compressão de estado e análise de algoritmos, mostrando por que uma captura atraente localmente não garante a melhor rota completa.
