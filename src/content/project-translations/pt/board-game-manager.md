---
summary: "Aplicação de terminal em C++ para jogos de tabuleiro, jogadores e estatísticas de partidas."
role: "Projetei as interações entre classes e implementei e testei as classes Sistema e Xadrez."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Nossa equipe construiu uma aplicação de terminal em C++ que reúne cadastro de jogadores, partidas de jogos de tabuleiro e resultados persistentes. Reversi e Lig-4 compartilham a plataforma com Jogo da Velha e um protótipo simplificado de xadrez, usando uma interface abstrata para separar comportamentos comuns das regras de cada jogo.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Minha contribuição se concentrou na arquitetura e nas interações entre classes. Criei, implementei e testei `Sistema`, que coordena jogadores, execução das partidas, comandos e persistência em arquivos. Também desenvolvi e testei `Xadrez`, incluindo a leitura das jogadas e os movimentos das peças dentro das regras simplificadas do protótipo.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Um desafio de projeto foi definir interfaces de jogos integradas ao sistema que continuassem testáveis de forma independente. Essa divisão conectou herança e polimorfismo a decisões práticas sobre responsabilidades, exceções e fluxos de entrada e saída. O trabalho reforçou o projeto modular e o desenvolvimento colaborativo, apoiados por testes com doctest e documentação com Doxygen.
