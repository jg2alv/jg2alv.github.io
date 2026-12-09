---
summary: "Simulador de eventos discretos em C++ para filas hospitalares, alocação de recursos e tempos de espera."
role: "Implementei individualmente os modelos de paciente e procedimento, filas encadeadas, escalonador com min-heap e ciclo de simulação orientado a eventos."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

O que acontece com a espera quando pacientes disputam recursos hospitalares limitados? Critical Queue explora essa pergunta por uma simulação de eventos discretos em C++ que acompanha pacientes da entrada e triagem à consulta, aos procedimentos adicionais e à alta.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Construí os modelos de pacientes e procedimentos, filas FIFO encadeadas e um escalonador com min-heap próprio. Após a triagem, três níveis de urgência determinam a fila atendida primeiro; as unidades disponíveis de cada procedimento limitam os atendimentos simultâneos. A simulação avança diretamente ao próximo evento, desempata horários pelos identificadores dos pacientes e gera relatórios individuais separando tempo total no hospital, tratamento e espera.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Coordenar transições de estado, ordem de eventos e alocação de recursos exigiu consistência com o tempo simulado em cada decisão. A implementação aprofundou minha compreensão de escalonamento por prioridades e estruturas dinâmicas e mostrou como um modelo bem definido facilita examinar a relação entre capacidade de atendimento e tempo de espera.
