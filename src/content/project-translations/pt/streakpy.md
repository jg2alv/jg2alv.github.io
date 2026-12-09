---
summary: "Protótipo de automação de navegador em Python para lições de norueguês no Duolingo."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

streakpy explora automação de navegador para uma lição de prática de norueguês no Duolingo, originalmente com o objetivo de manter uma sequência de estudo. Usa Pyppeteer para gerenciar a página da lição e uma página separada do Google Tradutor, inserir traduções e pular os exercícios de fala ou escuta compatíveis.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

A configuração do idioma guarda a URL de prática, o código de tradução e um dicionário de exceções. Ao encontrar uma correção, o script captura a resposta esperada e a salva para uso futuro, criando um pequeno ciclo persistente de retorno em vez de repetir indefinidamente a mesma falha.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

A implementação também salva capturas de progresso para inspeção. Continua sendo um protótipo histórico de um único curso: a configuração incluída é somente de norueguês, a lógica depende de estruturas antigas de páginas e o repositório não estabelece suporte a outros cursos nem manutenção confiável de sequências atualmente.
