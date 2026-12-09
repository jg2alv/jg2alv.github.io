---
summary: "Experimentos en Python que comparan algoritmos de agrupamiento k-center con K-Means."
role: "Implementé los algoritmos de agrupamiento, las métricas de distancia y el flujo de evaluación experimental."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Implementé dos enfoques de agrupamiento por k-centros en Python: selección del centro más lejano y refinamiento por intervalos del radio de cobertura. Ambos trabajan con matrices de distancia precalculadas. También construí funciones de distancia de Minkowski y Mahalanobis a partir de sus definiciones matemáticas con NumPy e integré K-Means de scikit-learn como referencia de comparación.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El flujo experimental combina conjuntos sintéticos con diez bases reales de UCI. Genera distintas formas de grupos y niveles de superposición, normaliza atributos numéricos y submuestrea bases grandes para limitar el tamaño de las matrices completas de distancia. Para cada configuración registra radio de agrupamiento, silueta, índice de Rand ajustado y tiempo en ejecuciones repetidas, exportando medias y desviaciones estándar agregadas.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Un reto central fue comparar métodos que optimizan objetivos distintos sin reducir la calidad a una sola medida. Variar métricas de distancia y tolerancias de refinamiento conectó algoritmos de aproximación con evaluación empírica; gestionar el almacenamiento cuadrático de las matrices puso de relieve el coste práctico de las decisiones algorítmicas.
