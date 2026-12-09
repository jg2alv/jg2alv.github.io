---
summary: "Implementación en Verilog de la decodificación y ejecución de ADD en un procesador RISC-V educativo."
role: "Implementé la instrucción ADD, modificando los módulos de decodificación y ejecución en un proyecto de equipo."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Chip Happens explora cómo una instrucción de máquina se convierte en una operación de hardware. En equipo, amplié módulos Verilog proporcionados para un datapath didáctico RISC-V de 32 bits. El código separa búsqueda de instrucciones, decodificación, ejecución, memoria de datos y escritura de resultados en componentes distintos.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Mi responsabilidad fue la instrucción ADD. Modifiqué los archivos de decodificación y ejecución para conectar la instrucción basada en registros con la selección de operandos, el control de la ALU y el resultado de la suma. Esto exigió seguir los campos de la instrucción a través de la lógica de control en lugar de tratar la suma como una expresión aritmética aislada.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Coordinar estas decisiones entre módulos significó trabajar en las interfaces entre decodificación y ejecución. La implementación profundizó mi comprensión de lenguajes de descripción de hardware, codificación de instrucciones y relación entre señales de control y comportamiento del datapath, mostrando cómo una instrucción pequeña depende de varios componentes que cooperan.
