---
summary: "Procedimentos em assembly RISC-V para validar vetores e realizar cálculos aninhados de estoque."
role: "Implementei individualmente as rotinas de verificação de sequência e cálculo de estoque em assembly RISC-V."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

RISC Business leva dois algoritmos familiares ao nível das instruções. Implementei um procedimento RISC-V que verifica se um vetor de inteiros é estritamente crescente, usando acesso à memória por palavras e desvios condicionais. Ele rejeita valores adjacentes iguais ou decrescentes e trata vetores de zero ou um elemento sem ler fora dos limites.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

O segundo exercício calcula totais ajustados de estoque por três procedimentos aninhados: soma, ajuste de preços e um multiplicador inteiro adicional. Cada rotina salva e restaura o endereço de retorno na pilha, preservando a sequência de chamadas enquanto o programa percorre o vetor de preços.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Os desafios principais foram controlar limites do vetor e manter retornos corretos entre chamadas aninhadas. Rotinas de verificação embutidas comparam valores retornados aos esperados. O trabalho aprofundou minha compreensão de aritmética de ponteiros, registradores de argumentos, gestão da pilha e responsabilidades de baixo nível ocultadas por chamadas de função em linguagens mais abstratas.
