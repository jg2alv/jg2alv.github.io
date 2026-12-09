---
summary: "Experimento em Python que gera combinações de pixels e estima quantidades de imagens e armazenamento."
role: ""
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

oracle transforma uma grade minúscula de pixels em um experimento de combinatória. Construí um gerador Python que cria imagens Pillow a partir de produtos cartesianos de cores, usando valores RGB completos ou uma paleta de preto e branco.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Uma função separada calcula o tamanho da paleta elevado à quantidade de pixels. O estimador de armazenamento cria três JPEGs de amostra e multiplica seu tamanho médio codificado pela contagem teórica, enquanto o gerador salva imagens com nomes baseados em UUID.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

O principal aprendizado foi separar o espaço de busca teórico de sua representação prática. Pequenos aumentos da grade provocam crescimento exponencial, e a compressão JPEG faz com que enumerar pixels exatos seja diferente de produzir arquivos salvos distintos. O protótipo também expõe limites na indexação de grades retangulares e na inicialização da pasta de saída, concentrando sua utilidade em experimentos com grades quadradas minúsculas.
