---
summary: "Simulador de caché en Python para analizar asignación, reemplazo, aciertos y fallos."
role: "Implementé la caché y toda la lógica de aciertos y fallos y documenté el código con comentarios en un proyecto de equipo."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Cache Flow hace visibles las decisiones de ubicación en memoria en cada acceso. Desarrollado en equipo, el simulador en Python procesa trazas de direcciones hexadecimales en configuraciones de correspondencia directa, asociativas por conjuntos y totalmente asociativas. La capacidad, el tamaño de línea y la asociatividad determinan la organización; el modelo sigue la ubicación de bloques, no los datos de la memoria principal.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Implementé la caché y toda la lógica de aciertos y fallos, incluyendo identificación de bloques, selección de conjuntos, contabilización de accesos y reemplazo FIFO. Cada conjunto llena sus líneas antes de expulsar la entrada más antigua; los aciertos conservan el orden de reemplazo. También documenté estas decisiones con comentarios en el código.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El problema principal fue mantener coherentes la descomposición de direcciones, el estado de la caché y el historial de accesos entre configuraciones. Tablas del notebook, contadores y un control deslizante interactivo muestran los cambios paso a paso. El trabajo profundizó mi comprensión de jerarquías de memoria, asociatividad y del efecto de las políticas de reemplazo sobre accesos repetidos.
