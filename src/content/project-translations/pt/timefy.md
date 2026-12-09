---
summary: "Protótipo de extensão em JavaScript que soma a duração dos vídeos carregados em playlists do YouTube."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

timefy acrescenta um resumo de duração às playlists do YouTube. Construí um script de conteúdo JavaScript que lê os tempos das miniaturas carregadas, converte formatos de minutos e horas em segundos e os agrega em um total.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Com jQuery, o script insere o resultado na área de estatísticas da playlist e acrescenta uma dica com o total bruto em segundos. Conectei o recálculo à rolagem para incluir entradas carregadas posteriormente e reutilizei o elemento de resumo nas atualizações.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O principal aprendizado foi tratar o DOM como uma visão parcial de dados em mudança: vídeos ainda não carregados não entram no total. O trabalho conectou leitura de durações, agregação e atualização de interface e expôs casos extremos de formatação na passagem de horas e de ciclo de vida da página. Manifest V2 e seletores históricos delimitam a atualização de compatibilidade necessária para evoluir o protótipo.
