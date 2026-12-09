---
summary: "Shell em C com execução de comandos Linux, redirecionamento de arquivos e pipelines."
role: "Implementei redirecionamento de entrada e saída em um projeto de shell C/Linux desenvolvido em dupla."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Desenvolvido em dupla, Stream Shift estende a estrutura de shell C fornecida com execução de comandos Linux, redirecionamento de arquivos e pipelines. O analisador sintático foi fornecido, concentrando o trabalho na camada de execução: criar processos, iniciar programas existentes e conectar seus fluxos de dados.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Implementei o redirecionamento de entrada e saída. Com os modos de arquivo e fluxos de destino fornecidos pelo analisador, a implementação abre o arquivo solicitado, redireciona a entrada ou saída padrão com `dup2` e fecha o descritor temporário. Arquivos de entrada são abertos somente para leitura; os de saída são criados ou truncados conforme o modo. Assim, comandos existentes leem arquivos ou gravam resultados em disco sem alterar seu próprio código.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

A preocupação central foi separar o que um comando faz da origem e do destino de seus dados. Implementar essa divisão aprofundou minha compreensão do tempo de vida de descritores, fluxos padrão e relação entre execução de processos e E/S. Também tornou concreta a sintaxe conhecida do shell como uma sequência de chamadas ao sistema operacional.
