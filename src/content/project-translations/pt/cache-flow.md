---
summary: "Simulador de cache em Python para analisar mapeamento, substituição, acertos e faltas."
role: "Implementei a cache e toda a lógica de acertos e faltas e documentei o código com comentários em um projeto de equipe."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Cache Flow torna visíveis as decisões de posicionamento na memória a cada acesso. Desenvolvido em equipe, o simulador em Python processa rastros de endereços hexadecimais em configurações de mapeamento direto, associativas por conjuntos e totalmente associativas. Capacidade, tamanho de linha e associatividade determinam a organização; o modelo acompanha o posicionamento de blocos, e não os dados da memória principal.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Implementei a cache e toda a lógica de acertos e faltas, incluindo identificação de blocos, seleção de conjuntos, contabilização dos acessos e substituição FIFO. Cada conjunto preenche suas linhas antes de remover a entrada mais antiga; os acertos preservam a ordem de substituição. Também documentei essas decisões com comentários no código.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O principal problema foi manter a decomposição dos endereços, o estado da cache e o histórico de acessos consistentes entre configurações. Tabelas no notebook, contadores e um controle deslizante interativo expõem as mudanças passo a passo. O trabalho aprofundou minha compreensão de hierarquias de memória, associatividade e do efeito das políticas de substituição sobre acessos repetidos.
