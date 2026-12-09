---
summary: "Protótipo para acompanhar preços de uma lista da Amazon e visualizar seu histórico."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

AmazonPriceTracker explora um fluxo para acompanhar os preços de produtos em uma lista de desejos compartilhada da Amazon. O código de automação do navegador percorre a lista e extrai preços, identificadores, links, imagens, informações de autoria e outros campos dos produtos.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

A persistência foi projetada em torno de registros organizados por data em um arquivo JSON local. Um componente agrupa as observações por produto e desenha históricos de preços com Matplotlib; um argumento de somente leitura acessa diretamente os dados já coletados.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O repositório é um protótipo inacabado. Ele demonstra o caminho pretendido entre extração no navegador, histórico local estruturado e comparação visual, mas há defeitos de inicialização e de conciliação dos itens que precisam ser corrigidos antes que o fluxo completo possa ser considerado funcional.
