---
summary: "Jogo de batalha de naves em C com cliente, servidor e protocolo TCP próprio."
role: "Implementei o protocolo TCP cliente-servidor, as regras de combate e o tratamento do estado de sessão em C."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Starfleet Protocol transforma uma batalha de naves no terminal em uma aplicação de redes. Construí um cliente e um servidor C com sockets TCP POSIX: o jogador escolhe manobras no cliente, enquanto o servidor escolhe uma ação oposta e resolve o confronto. A conexão aceita IPv4 e IPv6.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Um protocolo próprio transporta pedidos de ação, resultados das batalhas, valores de vida, atualizações de inventário e eventos de encerramento. As regras de combate são determinísticas depois de conhecidas as duas ações, separando decisões de jogo da aleatoriedade da jogada adversária. A sessão acompanha dano, turnos, torpedos e escudos até destruição ou fuga.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O projeto reúne projeto de protocolos e gestão de estado. Cliente e servidor precisam concordar sobre formato das mensagens, próximo evento e encerramento da sessão. Isso torna a separação entre transporte, lógica de jogo e interação do usuário uma preocupação central de projeto.
