---
summary: "Protótipo de automação de navegador em Python para coletar e exportar mídias do Instagram."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

scrapegram explora como a automação de navegador transforma páginas de perfis em coleções estruturadas de links de mídia. Construí uma CLI Python com Pyppeteer para rolar perfis do Instagram, acompanhar grupos de publicações descobertos e inspecionar posts em busca de URLs de fotos, vídeos e carrosséis.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Os links podem ser exibidos no terminal, acrescentados a uma exportação de texto ou baixados com Requests. Acrescentei caminhos de saída configuráveis e nomes sequenciais, baseados em UUID ou derivados da origem, além de tipos de erro para perfis indisponíveis, contas privadas e falhas nas solicitações de mídia.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O trabalho conectou controle assíncrono do navegador, projeto de CLI e gravação de arquivos por fluxo. Também expôs restrições de confiabilidade: seletores históricos e esperas sem limite fragilizam a automação, enquanto operações bloqueantes no ciclo de eventos evidenciam a diferença entre sintaxe assíncrona e execução concorrente. O resultado é um protótipo histórico com aprendizados sobre limites de espera, encerramento do navegador e adaptação a interfaces dinâmicas.
