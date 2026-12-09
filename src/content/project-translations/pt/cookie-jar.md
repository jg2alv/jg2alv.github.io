---
summary: "Loja virtual de cookies com carrinho de compras e finalização de pedidos pelo WhatsApp."
role: "Implementei o carrinho no frontend e no backend, desenvolvi a finalização de pedidos pelo WhatsApp e escrevi testes para as duas funcionalidades."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Nossa equipe desenvolveu uma loja virtual para a De Mala e Cuia, uma empresa familiar de cookies, transformando um trabalho de engenharia de software em uma aplicação prática de vendas. O sistema combina HTML, CSS e JavaScript com um backend Node.js/Express e PostgreSQL para integrar catálogo, carrinho e pedidos pelo WhatsApp.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Fiquei responsável pelo carrinho no frontend e no backend, pela finalização pelo WhatsApp e pelos testes das duas funcionalidades. O carrinho permite adicionar e remover produtos, ajustar quantidades em gramas e calcular subtotais, estimativas de frete e totais. No servidor, o fluxo valida os itens enviados, consulta os preços atuais do catálogo e armazena o pedido e seus itens em uma transação PostgreSQL.

A principal preocupação de integração foi manter estado do carrinho, preços e pedido final consistentes entre navegador e servidor. A finalização usa os dados retornados pelo servidor para preparar uma mensagem de WhatsApp que o cliente revisa e envia. Escrevi testes de operações e totais do carrinho, envio e validação de pedidos, tratamento de erros e formatação da mensagem, com Jest e cenários de navegador em Playwright.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O principal aprendizado foi a prática com ferramentas e métodos de engenharia de software, especialmente histórias de usuário. Transformar a necessidade de criar um carrinho em comportamentos específicos conectou requisitos, implementação e testes. A modelagem UML e o backend em camadas explicitaram responsabilidades e integrações. Aplicar essas práticas a uma empresa familiar lhes deu um propósito concreto além da sala de aula.
