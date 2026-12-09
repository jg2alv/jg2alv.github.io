---
summary: "Resolvedor simplex em Julia que identifica programas lineares ótimos, inviáveis e ilimitados."
role: "Implementei um solver simplex em Julia para classificar programas lineares e calcular valores objetivos ótimos finitos."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Pivot Point implementa o método simplex para programas lineares na forma padrão de igualdade, maximizando um objetivo sob restrições de igualdade e variáveis não negativas. Desenvolvido em Julia sem bibliotecas de matrizes ou álgebra linear, o solver trabalha diretamente com a representação numérica do problema.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O escopo vai além de encontrar um valor objetivo favorável. O programa distingue ótimo finito, inviabilidade e ilimitabilidade, incluindo instâncias com coeficientes e termos independentes negativos. Inicialização, pivoteamento, condições de parada e comparações de ponto flutuante são preocupações centrais.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O projeto conecta teoria de otimização e programação numérica: transformar restrições em cálculos, interpretar o estado do algoritmo e produzir uma resposta consistente com a situação do problema.
