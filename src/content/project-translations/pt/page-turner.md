---
summary: "Simulador em C e relatório experimental que comparam políticas de substituição de páginas e tabelas de páginas."
role: "Escrevi o relatório final, cobrindo justificativas de projeto, arquitetura, comparações experimentais, compromissos das tabelas de páginas e conclusões."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Desenvolvido em dupla, este simulador C reproduz rastros de leitura e escrita para examinar a gestão de memória virtual sem modificar o sistema operacional. Modela substituição Random, FIFO, LRU e Second Chance e tabelas densas, de dois níveis, de três níveis e invertidas, registrando faltas de página, gravações de páginas modificadas e custos de armazenamento das tabelas.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Fiquei responsável pelo relatório final, explicando as razões das políticas e estruturas escolhidas, a arquitetura e as principais estruturas de dados do simulador e as decisões usadas para interpretar a especificação. Relacionei essas escolhas às expectativas sobre localidade de acesso, pressão de memória e custo da tradução de endereços.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O relatório compara rastros de compilação, processamento de matrizes, compressão e simulação de partículas em dois cenários: aumentar a memória física com páginas de 4 KiB e manter a memória constante variando páginas de 2 a 64 KiB. Também examina compromissos de armazenamento e consulta das tabelas, relaciona o comportamento observado às hipóteses iniciais, discute divergências e identifica possíveis extensões.

Um aprendizado central foi separar qualidade de substituição e custo de tradução: contar faltas de página não descreve sozinho os compromissos de recursos da gestão de memória. Sintetizar os experimentos em uma narrativa técnica clara reforçou minha capacidade de interpretar sistemas e comunicar conclusões baseadas em evidências.
