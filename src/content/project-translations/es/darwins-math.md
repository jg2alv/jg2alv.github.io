---
summary: "Framework en Python que evoluciona expresiones matemáticas mediante regresión simbólica."
role: "Implementé el framework de programación genética, los métodos de selección, los operadores genéticos y las herramientas experimentales."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Darwin's Math trata el descubrimiento de ecuaciones como una búsqueda evolutiva. Construí un framework Python de regresión simbólica que representa expresiones matemáticas como árboles inmutables y las evalúa con RMSE. La misma implementación trabaja con dos bases sintéticas y una base de resistencia a compresión del hormigón.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Implementé inicialización ramped half-and-half, cruce y mutación de subárboles, elitismo y tres estrategias de selección de padres: ruleta, torneo y epsilon-lexicase. La última usa errores por caso y un umbral basado en la desviación absoluta mediana, permitiendo que la selección responda al rendimiento en ejemplos individuales, además de una medida agregada.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Mantener la búsqueda numéricamente estable y los experimentos interpretables exigió aritmética protegida, límites de profundidad y seguimiento separado de duplicados estructurales, crecimiento de árboles y resultados de operadores. También construí comandos de experimentación e informes con semillas que conservan configuraciones, registran cada generación y evalúan la mejor expresión del entrenamiento con datos de prueba separados. El trabajo conectó búsqueda evolutiva, sensibilidad a parámetros, reproducibilidad y la diferencia entre ajuste al entrenamiento y generalización.
