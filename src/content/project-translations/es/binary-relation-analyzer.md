---
summary: "Herramienta en C para verificar relaciones binarias y calcular sus clausuras matemáticas."
role: "Implementé individualmente el modelo de relaciones, las comprobaciones de propiedades, las rutinas de cierre y el informe de línea de comandos."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Una relación puede parecer sencilla sobre el papel y esconder reglas sutiles de simetría, dirección y alcanzabilidad. Traduje esas definiciones en un analizador de línea de comandos en C que examina seis propiedades, clasifica relaciones de equivalencia y órdenes parciales y presenta los pares ordenados que sustentan sus conclusiones.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Implementé estructuras para conjuntos y relaciones, búsquedas de pertenencia de pares, rutinas de comprobación y la construcción de cierres reflexivo, simétrico y transitivo. El cierre transitivo exigió más de una pasada: las conexiones recién añadidas pueden revelar nuevos pares ausentes, por lo que la implementación repite composición y unión hasta no encontrar nuevas conexiones. El informe ordena los pares lexicográficamente para facilitar su inspección.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El reto central fue convertir condiciones matemáticas en operaciones explícitas sin confundir conceptos relacionados, como simetría y antisimetría. Trabajar con composición de pares, detección de duplicados y cierre iterativo conectó matemáticas discretas, razonamiento algorítmico, estructuras dinámicas y resultados explicables en la línea de comandos.
