---
summary: "Análise de cestas de compras para descobrir produtos frequentemente adquiridos juntos."
role: "Responsável pela compreensão e preparação dos dados: diagnóstico de qualidade, limpeza, construção das transações e comparação crítica das recomendações do LLM."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Históricos de compras escondem relações que os totais de vendas não revelam. Nossa equipe aplicou mineração de padrões frequentes ao Online Retail II para identificar produtos comprados juntos, extraindo regras de associação com FP-Growth e examinando suporte, confiança, lift e convicção. Também comparamos a assistência básica de um LLM com uma abordagem guiada por eficiência, escalabilidade, usabilidade e acessibilidade.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Minha responsabilidade foi compreender e preparar os dados. Examinei valores ausentes, descrições inconsistentes, cancelamentos e a longa cauda de itens raramente comprados. Organizei a limpeza e a preparação das transações por notas fiscais e códigos estáveis de produtos, removi compras inválidas e identificadores de clientes desnecessários e mantive descrições para tornar as regras legíveis. A presença binária dos itens alinhou a representação à pergunta sobre o que era comprado em conjunto.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

A abordagem básica já propunha uma estrutura viável de cestas, mas as respostas guiadas explicitaram decisões de filtragem, perda de informação e documentação. Na comparação dos modelos, essa ênfase também deslocou a atenção do Apriori como escolha padrão para o FP-Growth e para apresentações adequadas a leitores não técnicos. Corrigimos sugestões que ampliavam desnecessariamente o escopo, como discretizar quantidades, e tratamos a filtragem de itens raros como uma escolha documentada com custos e benefícios.

O principal aprendizado foi que diretrizes explícitas podem orientar um LLM para restrições práticas sem tornar suas recomendações automaticamente válidas. A revisão humana continuou essencial para manter o foco, verificar parâmetros e distinguir associações úteis de padrões restritos a coleções temáticas. Recomendações mais claras ajudaram a equipe a raciocinar sobre o fluxo, mas suas premissas ainda precisavam ser verificadas.
