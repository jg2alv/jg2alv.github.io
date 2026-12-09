---
summary: "Protótipo em Python que reúne questões e soluções do MeuBernoulli em materiais de estudo em PDF."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

mbsh transforma um fluxo recorrente de materiais de estudo em um shell interativo Python. Construí o protótipo em torno do mENEM, um utilitário para escolher simulados e assuntos no MeuBernoulli, selecionar questões por acerto e indicadores de dificuldade e coletar imagens dos enunciados e das resoluções.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

A navegação usa pyppeteer, as imagens são baixadas com Requests e Pillow as converte em páginas PDF. Um despachante assíncrono de comandos conecta essas etapas a configurações, histórico e um shell aninhado. A geração do documento coloca primeiro as questões selecionadas e depois suas resoluções, apoiando um fluxo de prática seguida de revisão.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O principal desafio foi coordenar estado do navegador, autenticação e saída local entre vários comandos. O protótipo conectou automação assíncrona à geração de documentos e evidenciou compromissos de confiabilidade em integrações baseadas em páginas. A implementação ainda tem limitações no processamento de argumentos e na inicialização de lotes, e seus seletores dependem da estrutura da plataforma.
