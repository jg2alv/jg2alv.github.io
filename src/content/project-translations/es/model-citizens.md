---
summary: "Cinco modelos de optimización para empaquetado, producción y grafos con Julia y JuMP."
role: "Formulé e implementé cinco modelos de optimización con Julia, JuMP y Gurobi."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Model Citizens convierte cinco problemas de optimización en modelos matemáticos ejecutables. Con Julia, JuMP y Gurobi, formulé empaquetado en contenedores, clique máxima, planificación de producción con atrasos, coloración mínima de grafos y coloración acromática. Los problemas comparten un solver, pero requieren distintas definiciones de variables, restricciones y objetivos.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El reto de modelado es conservar el significado de cada decisión: asignación y capacidad en el empaquetado, adyacencia mutua en las cliques, balances de inventario y atrasos en producción y compatibilidad entre colores de vértices. La coloración acromática añade la exigencia de que todo par de colores usados aparezca en los extremos de alguna arista.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El proyecto conecta formulación matemática e implementación, desde la lectura de instancias hasta la obtención e interpretación de valores objetivo. Muestra por qué la utilidad de un solver depende de la calidad del modelo que recibe.
