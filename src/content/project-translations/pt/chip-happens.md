---
summary: "Implementação em Verilog da decodificação e execução de ADD em um processador RISC-V educacional."
role: "Implementei a instrução ADD, modificando os módulos de decodificação e execução em um projeto de equipe."
---
<h2 id="pt-problem" aria-label="Problema">./problem</h2>

Chip Happens explora como uma instrução de máquina se transforma em uma operação de hardware. Em equipe, estendi módulos Verilog fornecidos para um datapath didático RISC-V de 32 bits. O código separa busca de instruções, decodificação, execução, memória de dados e escrita de resultados em componentes distintos.

<h2 id="pt-contribution" aria-label="Minha contribuição">./contribution</h2>

Minha responsabilidade foi a instrução ADD. Modifiquei os arquivos de decodificação e execução para conectar a instrução baseada em registradores à seleção de operandos, ao controle da ALU e ao resultado da soma. Isso exigiu acompanhar os campos da instrução pela lógica de controle em vez de tratar a soma como uma expressão aritmética isolada.

<h2 id="pt-results" aria-label="Resultados">./results</h2>

Coordenar essas decisões entre módulos significou trabalhar nas interfaces entre decodificação e execução. A implementação aprofundou minha compreensão de linguagens de descrição de hardware, codificação de instruções e relação entre sinais de controle e comportamento do datapath, mostrando como uma instrução pequena depende de vários componentes cooperando.
