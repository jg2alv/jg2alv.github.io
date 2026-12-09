---
summary: "Sistema de ordenação em C++ que cria vários índices de ponteiros sem mover os registros originais."
role: "Projetei e implementei individualmente o modelo de registros, o leitor de arquivos, os índices por ponteiros e as rotinas reutilizáveis de ordenação."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Uma base pode contar histórias diferentes conforme sua ordenação. Para Pointer Sisters, construí uma aplicação C++ que lê registros xCSV e produz visões ordenadas por nome, CPF e endereço, mantendo os registros em uma única alocação compartilhada.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Implementei três índices por ponteiros e rotinas reutilizáveis de Insertion Sort, Merge Sort e QuickSort híbrido. Ponteiros de função escolhem o algoritmo, e ponteiros para membros escolhem o campo de comparação, permitindo que a mesma infraestrutura atenda às três visões. A rotina híbrida usa Insertion Sort em partições pequenas; as verificações de leitura e o tratamento de erros cobrem campos vazios, acesso a arquivos e falhas de alocação.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Manter três ordenações independentes sobre armazenamento compartilhado exigiu cuidado com ponteiros e tempos de vida das alocações. O trabalho aprofundou minha compreensão de indireção, reutilização de algoritmos e do compromisso entre mover dados e seguir ponteiros, conectando teoria de ordenação, gestão de memória e localidade de referência.
