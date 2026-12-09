---
summary: "Circuito en SystemVerilog que calcula el resto entre cinco de una lectura de sensor de cuatro bits."
role: "Diseñé y documenté individualmente la lógica combinacional e implementé el módulo SystemVerilog y el banco de pruebas de simulación."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

High Five convierte un problema aritmético compacto en un ejercicio completo de lógica digital: recibir una lectura de sensor de cuatro bits y devolver su resto módulo cinco en tres bits. Mapeé las dieciséis combinaciones en una tabla de verdad, derivé expresiones booleanas canónicas y usé mapas de Karnaugh para documentar formas simplificadas de producto de sumas y el diagrama de puertas correspondiente.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El módulo SystemVerilog expresa el mapeo mediante una tabla combinacional explícita con `case`. También implementé un banco de pruebas que aplica lecturas de sensor, monitorea entradas y salidas y genera un archivo VCD para inspeccionar las formas de onda.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Mantener coherentes la especificación numérica, la representación booleana y el comportamiento HDL fue central al proyecto. Trabajar entre estas representaciones profundizó mi comprensión de codificación binaria, circuitos combinacionales e inspección por simulación, conectando el álgebra de un circuito con las señales que produce.
