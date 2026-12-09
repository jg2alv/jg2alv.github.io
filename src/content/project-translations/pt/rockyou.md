---
summary: "Experimento em Python para geração exaustiva de strings e estimativa de recursos."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

rockyou explora a rapidez com que um alfabeto pequeno vira um grande espaço de busca. Implementei um gerador Python que enumera produtos cartesianos em um intervalo inclusivo de comprimentos, com controles separados para seleção do alfabeto e formatação da saída.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O núcleo usa `itertools.product` para produzir tuplas de caracteres de forma preguiçosa. Uma camada as une em strings com prefixos, sufixos e separadores opcionais, enquanto um estimador calcula combinações, aproxima o tamanho da saída e extrapola o tempo de geração a partir de uma amostra local temporária.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O aprendizado central foi que um gerador compacto não torna barata uma carga exponencial. O projeto conectou funções geradoras, contagem combinatória e custos de gravação em arquivos, incluindo a diferença entre estimativa e medição. A CLI atual tem um erro de digitação na validação de comprimentos que impede o uso normal, e a escrita ainda acrescenta consumo evitável de memória.
