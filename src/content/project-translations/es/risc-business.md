---
summary: "Procedimientos en ensamblador RISC-V para validar vectores y realizar cálculos anidados de inventario."
role: "Implementé individualmente las rutinas de verificación de secuencias y cálculo de inventario en ensamblador RISC-V."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

RISC Business lleva dos algoritmos familiares al nivel de instrucciones. Implementé un procedimiento RISC-V que comprueba si un vector de enteros es estrictamente creciente, usando acceso a memoria por palabras y saltos condicionales. Rechaza valores adyacentes iguales o decrecientes y trata vectores de cero o un elemento sin leer fuera de sus límites.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El segundo ejercicio calcula totales ajustados de inventario mediante tres procedimientos anidados: suma, ajuste de precios y un multiplicador entero adicional. Cada rutina guarda y restaura la dirección de retorno en la pila, conservando la secuencia de llamadas mientras el programa recorre el vector de precios.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Los principales retos fueron controlar límites del vector y mantener retornos correctos entre llamadas anidadas. Rutinas de verificación integradas comparan valores devueltos con los esperados. El trabajo profundizó mi comprensión de aritmética de punteros, registros de argumentos, gestión de pila y responsabilidades de bajo nivel ocultas por las llamadas de función en lenguajes más abstractos.
