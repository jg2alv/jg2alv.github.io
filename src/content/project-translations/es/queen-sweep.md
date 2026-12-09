---
summary: "Comparación en Python de rutas óptimas y voraces de captura de la reina en tableros con obstáculos."
role: "Implementé búsquedas de distancia para movimientos de la reina, programación dinámica sobre subconjuntos y una heurística del peón más cercano."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Capturar todos los peones con una reina se convierte en un problema de rutas cuando los obstáculos alteran el tablero. Implementé dos enfoques en Python: una estrategia de programación dinámica que encuentra un orden de captura con el mínimo de movimientos y una alternativa voraz que elige repetidamente el peón restante más cercano.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

En la programación dinámica, las búsquedas en anchura calculan distancias entre la reina y los peones. Una recurrencia de Held–Karp usa máscaras de bits para representar objetivos visitados y evaluar secuencias sin enumerar todas las permutaciones. La implementación voraz construye un grafo explícito de movimientos de la reina y usa búsquedas en anchura sucesivas para elegir el siguiente objetivo.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Separar movimiento en el tablero y optimización sobre subconjuntos fue el reto central. El informe compara ambos enfoques en ocho casos, discutiendo tiempo y calidad de soluciones. El trabajo conectó modelado de grafos, compresión de estado y análisis de algoritmos, mostrando por qué una captura atractiva localmente no garantiza la mejor ruta completa.
