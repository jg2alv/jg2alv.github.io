---
summary: "Simulação em C que envia equipes de drones a alertas de desmatamento por UDP."
role: "Implementei mensagens UDP, despacho baseado em Dijkstra e threads POSIX sincronizadas no cliente em C."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Deforestation Patrol conecta monitoramento ambiental, processamento concorrente e algoritmos de grafos em um sistema simulado de resposta na Amazônia Legal. Desenvolvida em C, a aplicação troca mensagens UDP entre um cliente que simula sensores e missões de drones e um servidor que coordena os alertas. Há suporte a IPv4 e IPv6.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O servidor representa cidades e rotas de voo como um grafo ponderado. Para cada alerta, Dijkstra identifica a equipe disponível mais próxima, considerando as equipes já ocupadas em outras missões. Um protocolo binário transporta telemetria, ordens de despacho, confirmações e mensagens de conclusão para conectar monitoramento e resposta em um ciclo comum.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

No cliente, quatro threads POSIX separam monitoramento, telemetria, recepção de despachos e simulação de missões. Estado compartilhado e mutexes sincronizam essas atividades. O projeto reúne protocolos de comunicação, decisões de caminhos mínimos e coordenação entre fluxos independentes, sem depender de sensores ou drones físicos.
