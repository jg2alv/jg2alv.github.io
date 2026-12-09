---
summary: "Solucionador de corte mínimo en Python para calcular el coste de defender una capital."
role: "Modelé la defensa de la cuadrícula como una red de flujo e implementé capacidades residuales y búsqueda de caminos aumentantes."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Royal Cut convierte la defensa de un reino en un cálculo de corte mínimo: determinar el menor número de soldados que bloquea todas las rutas desde la frontera del mapa hasta la capital. Implementé el solver en Python, representando terrenos transitables mediante un grafo dirigido y excluyendo montañas infranqueables.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El reto central fue representar el coste de defender una posición, además de simplemente bloquear una carretera. Dividí cada celda transitable en vértices de entrada y salida, unidos por una arista cuya capacidad representa las tropas necesarias. Las conexiones de capacidad infinita conservan el movimiento entre celdas vecinas y una superfuente representa invasiones por la frontera.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Implementé una rutina Ford–Fulkerson basada en BFS, con aristas inversas y capacidades residuales actualizadas dinámicamente. Trabajar con identificadores de vértices, conexiones y caminos aumentantes profundizó mi comprensión de cómo el flujo máximo certifica el corte mínimo. El informe explica la reducción y analiza tiempo y memoria, conectando la implementación con el principio de optimización que fundamenta el resultado.
