---
summary: "Agente de Conecta 4 con Minimax, poda Alpha–Beta y búsqueda con límite de tiempo."
role: "Implementé y evalué un agente de búsqueda para Conecta Cuatro con Minimax, poda Alfa–Beta y profundización iterativa limitada por tiempo."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Implementé un agente Python para Conecta Cuatro, sustituyendo la selección aleatoria en el juego proporcionado por la asignatura. El agente evalúa un tablero de 6×7 y elige una jugada válida mediante una interfaz de búsqueda configurable. El servidor Flask y el cliente p5.js existentes proporcionaron el entorno de partidas y pruebas; mi implementación se centró en el motor de decisión.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

La búsqueda combina Minimax con profundidad limitada, puntuación de estados terminales y evaluación heurística de posiciones inconclusas. La poda Alfa–Beta elimina ramas que no cambian el resultado de Minimax; la profundización iterativa explora profundidades crecientes y conserva la mejor jugada dentro del presupuesto de búsqueda. El compromiso central es mirar más lejos sin perder el control del tiempo de respuesta.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El análisis experimental comparó profundidades de dos a cinco y límites de uno y dos segundos, siguiendo tasas de victoria, tiempo por jugada, estados visitados y profundidad alcanzada cuando correspondía. Las partidas contra un oponente humano añadieron observaciones cualitativas. El proyecto profundizó mi comprensión de búsqueda adversaria, decisiones heurísticas y relación entre coste computacional y comportamiento de juego, sin tratar una sola métrica como evaluación completa del agente.
