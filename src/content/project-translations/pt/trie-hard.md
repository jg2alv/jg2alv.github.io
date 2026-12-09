---
summary: "Buscador de notícias da BBC com trie comprimida, consultas booleanas e resultados ordenados."
role: "Projetei a arquitetura e as rotas do backend, implementei a trie e os algoritmos de recuperação e construí o protótipo inicial de integração do frontend."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Buscar em um arquivo de notícias exige mais que comparar strings. Em equipe, desenvolvi o backend do Centi!, mecanismo Python e Flask para artigos da BBC, definindo rotas, fronteiras dos módulos e fluxo de integração. Também preparei o protótipo inicial do frontend para desenvolver interface e recuperação sobre uma estrutura compartilhada.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Implementei a trie comprimida e os algoritmos de recuperação da aplicação. O índice associa termos a identificadores de documentos e frequências, persiste a árvore em formato binário próprio e guarda metadados separadamente. Expressões booleanas são convertidas para notação polonesa reversa, respeitando precedência de AND/OR e parênteses; artigos correspondentes são ordenados pela média dos escores-z da frequência dos termos e entregues com paginação e trechos destacados.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Os desafios incluíram dividir arestas da trie corretamente, preservar o índice entre sessões e conectar a avaliação das consultas a respostas web utilizáveis. O projeto reuniu estruturas de dados, análise de expressões, classificação estatística e arquitetura de backend em um fluxo completo de recuperação.
