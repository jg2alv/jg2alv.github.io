---
summary: "Programa en C que ordena sistemas solares mediante registros astronómicos jerárquicos y criterios de desempate."
role: "Implementé individualmente el lector jerárquico, el modelo de datos, la comparación multicriterio y la ordenación recursiva in-place."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Elegir qué sistemas solares explorar primero se convierte en un ejercicio de modelado y diseño de algoritmos. Construí un programa C que lee registros astronómicos y clasifica sistemas por seis criterios ordenados, desde el radio estelar hasta el momento del descubrimiento. Cada regla solo se aplica cuando empatan los criterios anteriores, convirtiendo un requisito narrativo en una estrategia precisa de comparación.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Representé sistemas, planetas y lunas con estructuras anidadas y vectores asignados dinámicamente e implementé el lector de archivos, las rutinas de métricas planetarias y lunares y un comparador específico. La ordenación usa particionado recursivo y reorganiza registros alrededor de un pivote en el mismo vector, sin duplicar los datos anidados.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El reto fue mantener coherentes la jerarquía, las reglas de comparación y los límites recursivos. El trabajo conectó punteros y asignación dinámica con razonamiento de divide y vencerás; archivos de entrada y salida esperada proporcionaron escenarios concretos para examinar desempates. También mostró cómo la representación de datos y el recálculo de métricas influyen en el coste práctico de una ordenación.
