---
summary: "Protótipo de extensão em JavaScript que adiciona velocidades extras de reprodução ao YouTube."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

speedify explora uma extensão pequena e focada da interface do player do YouTube. Construí um script de conteúdo JavaScript que define oito velocidades adicionais, de 2,25× a 4× em incrementos de 0,25×, e as insere no menu de configurações existente.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Com jQuery incluído no projeto, o script aguarda os controles, acompanha o menu de velocidade e cria opções focalizáveis com papéis de menu de seleção única. Selecionar uma velocidade atualiza `playbackRate`, o estado selecionado no menu e o rótulo exibido.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O projeto aprofundou minha compreensão do ciclo de vida de scripts de conteúdo, manipulação dinâmica do DOM e sincronização da interface com a reprodução. O desafio principal é a reconstrução dos controles pelo player: referências e eventos precisam continuar válidos após essas mudanças. A implementação salva usa Manifest V2 e seletores históricos em inglês; atualizar a compatibilidade faz parte de evoluir o protótipo.
