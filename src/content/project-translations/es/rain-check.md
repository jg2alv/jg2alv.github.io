---
summary: "Herramienta de grafos en Python para encontrar rutas entre refugios y refugios críticos en un festival."
role: "Implementé el modelado geométrico del grafo, la búsqueda en anchura y la detección de puntos de articulación."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Rain Check convierte un festival bajo una tormenta en un problema de grafos. Construí una aplicación Python de línea de comandos que modela refugios circulares como vértices y conecta refugios superpuestos o tangentes, permitiendo desplazarse sin salir de la cobertura. Una lista de adyacencia separa el modelo geométrico de los algoritmos de análisis.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Implementé búsqueda en anchura para encontrar el mínimo de transiciones entre los refugios de dos personas e identificar regiones conectadas. Una búsqueda en profundidad con tiempos de descubrimiento y valores low-link de Tarjan identifica puntos de articulación: refugios cuya eliminación desconecta áreas antes accesibles. Una rutina BFS en dos pasadas también estima distancias en cada componente.

<h2 id="es-results" aria-label="Resultados">./results</h2>

La parte más exigente fue identificar refugios críticos considerando regiones desconectadas y el caso especial de la raíz DFS. El trabajo reforzó mi comprensión de modelado de grafos, invariantes de recorrido y análisis de conectividad. El informe relaciona las decisiones algorítmicas con sus costes de tiempo y espacio.
