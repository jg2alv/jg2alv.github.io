---
summary: "Solucionador simplex en Julia que identifica programas lineales óptimos, inviables y no acotados."
role: "Implementé un solver simplex en Julia para clasificar programas lineales y calcular valores objetivo óptimos finitos."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Pivot Point implementa el método simplex para programas lineales en forma estándar de igualdad, maximizando un objetivo bajo restricciones de igualdad y variables no negativas. Desarrollado en Julia sin bibliotecas de matrices ni álgebra lineal, el solver trabaja directamente con la representación numérica del problema.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El alcance va más allá de encontrar un valor objetivo favorable. El programa distingue óptimo finito, inviabilidad y falta de acotación, incluyendo instancias con coeficientes y términos independientes negativos. Inicialización, pivoteo, condiciones de parada y comparaciones de coma flotante son preocupaciones centrales.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El proyecto conecta teoría de optimización y programación numérica: convertir restricciones en cálculos, interpretar el estado del algoritmo y producir una respuesta coherente con la situación del problema.
