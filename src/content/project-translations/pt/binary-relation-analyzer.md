---
summary: "Ferramenta em C para verificar relações binárias e calcular seus fechos matemáticos."
role: "Implementei individualmente o modelo de relações, as verificações de propriedades, as rotinas de fecho e o relatório de linha de comando."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Uma relação pode parecer simples no papel e ainda esconder regras sutis de simetria, direção e alcançabilidade. Traduzi essas definições em um analisador de linha de comando em C que examina seis propriedades, classifica relações de equivalência e ordens parciais e apresenta os pares ordenados que sustentam suas conclusões.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Implementei estruturas para conjuntos e relações, buscas de pertencimento de pares, rotinas de verificação e a construção dos fechos reflexivo, simétrico e transitivo. O fecho transitivo exigiu mais de uma passagem: conexões recém-adicionadas podem revelar novos pares ausentes, então a implementação repete composição e união até não encontrar novas conexões. O relatório organiza os pares em ordem lexicográfica para facilitar a inspeção.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O desafio central foi transformar condições matemáticas em operações explícitas sem confundir conceitos relacionados, como simetria e antissimetria. Trabalhar com composição de pares, detecção de duplicatas e fecho iterativo conectou matemática discreta, raciocínio algorítmico, estruturas dinâmicas e resultados explicáveis na linha de comando.
