---
summary: "Simulador en C e informe experimental que comparan políticas de reemplazo de páginas y tablas de páginas."
role: "Escribí el informe final, cubriendo justificaciones de diseño, arquitectura, comparaciones experimentales, compromisos de las tablas de páginas y conclusiones."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Desarrollado en pareja, este simulador C reproduce trazas de lectura y escritura para examinar la gestión de memoria virtual sin modificar el sistema operativo. Modela reemplazo Random, FIFO, LRU y Second Chance y tablas densas, de dos niveles, de tres niveles e invertidas, registrando fallos de página, escrituras de páginas modificadas y costes de almacenamiento de tablas.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Me encargué del informe final, explicando las razones de las políticas y estructuras elegidas, la arquitectura y las principales estructuras de datos del simulador y las decisiones usadas para interpretar la especificación. Relacioné esas elecciones con expectativas sobre localidad de acceso, presión de memoria y coste de traducción de direcciones.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El informe compara trazas de compilación, procesamiento de matrices, compresión y simulación de partículas en dos escenarios: aumentar la memoria física con páginas de 4 KiB y mantener constante la memoria variando páginas de 2 a 64 KiB. También examina compromisos de almacenamiento y consulta de tablas, relaciona el comportamiento observado con hipótesis iniciales, discute divergencias e identifica posibles ampliaciones.

Un aprendizaje central fue separar calidad de reemplazo y coste de traducción: contar fallos de página no describe por sí solo los compromisos de recursos de la gestión de memoria. Sintetizar los experimentos en una narrativa técnica clara reforzó mi capacidad de interpretar sistemas y comunicar conclusiones basadas en evidencias.
