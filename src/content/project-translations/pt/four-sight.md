---
summary: "Agente para Lig 4 com Minimax, poda Alpha–Beta e busca com limite de tempo."
role: "Implementei e avaliei um agente de busca para Lig-4 com Minimax, poda Alfa–Beta e aprofundamento iterativo limitado por tempo."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Implementei um agente Python para Lig-4, substituindo a escolha aleatória no jogo fornecido pela disciplina. O agente avalia um tabuleiro 6×7 e escolhe uma jogada válida por uma interface de busca configurável. O servidor Flask e o cliente p5.js existentes forneceram o ambiente de partidas e testes; minha implementação se concentrou no mecanismo de decisão.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

A busca combina Minimax com profundidade limitada, pontuação de estados terminais e avaliação heurística de posições inacabadas. A poda Alfa–Beta elimina ramos que não alteram o resultado do Minimax; o aprofundamento iterativo explora profundidades crescentes e mantém a melhor jogada encontrada dentro do orçamento de busca. O compromisso central é enxergar mais adiante sem perder o controle do tempo de resposta.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

A análise experimental comparou profundidades de dois a cinco e limites de um e dois segundos, acompanhando taxas de vitória, tempo por jogada, estados visitados e profundidade alcançada quando aplicável. Partidas contra um oponente humano acrescentaram observações qualitativas. O projeto aprofundou minha compreensão de busca adversarial, decisões heurísticas e relação entre custo computacional e comportamento de jogo, sem tratar uma única métrica como avaliação completa do agente.
