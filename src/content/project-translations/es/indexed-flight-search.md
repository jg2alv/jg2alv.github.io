---
summary: "Buscador de vuelos en C++ con índices AVL, filtros y resultados ordenados."
role: "Implementé individualmente el modelo de vuelos, los índices AVL, el analizador de consultas, las listas enlazadas y el algoritmo de ordenación de resultados."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Elegir un vuelo implica algo más que encontrar la tarifa más baja. Flight Club convierte combinaciones de ruta, precio, disponibilidad y tiempo de viaje en una lista ordenada, con prioridades de precio, duración y escalas definidas por separado en cada consulta.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Implementé el flujo de búsqueda en C++ con ocho índices AVL de atributos y una colección compartida de registros de vuelos. Las listas enlazadas agrupan registros con el mismo valor de atributo y un analizador propio divide consultas conjuntivas en cláusulas de comparación. Los candidatos se recuperan mediante los índices y se comprueban contra cada cláusula antes de que un QuickSort propio ordene sus punteros según la clasificación solicitada.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Integrar el flujo exigió reglas coherentes de comparación para texto, campos numéricos, filtrado y desempate, además de coordinar varios índices sin duplicar los vuelos subyacentes. El proyecto profundizó mi comprensión de árboles balanceados, procesamiento de consultas y ordenación multicriterio, conectando estructuras de bajo nivel con una búsqueda completa con restricciones definidas por el usuario.
