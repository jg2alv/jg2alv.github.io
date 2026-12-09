---
summary: "Shell en C con ejecución de comandos Linux, redirección de archivos y tuberías."
role: "Implementé redirección de entrada y salida en un proyecto de shell C/Linux desarrollado en pareja."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Desarrollado en pareja, Stream Shift amplía la estructura de shell C proporcionada con ejecución de comandos Linux, redirección de archivos y pipelines. El analizador sintáctico fue proporcionado, concentrando el trabajo en la capa de ejecución: crear procesos, iniciar programas existentes y conectar sus flujos de datos.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Implementé la redirección de entrada y salida. Con los modos de archivo y flujos de destino proporcionados por el analizador, la implementación abre el archivo solicitado, redirige entrada o salida estándar con `dup2` y cierra el descriptor temporal. Los archivos de entrada se abren en modo de solo lectura; los de salida se crean o truncan según el modo. Así, comandos existentes leen archivos o escriben resultados en disco sin cambiar su propio código.

<h2 id="es-results" aria-label="Resultados">./results</h2>

La preocupación central fue separar qué hace un comando del origen y destino de sus datos. Implementar esa división profundizó mi comprensión de la vida de los descriptores, flujos estándar y relación entre ejecución de procesos y E/S. También hizo concreta la sintaxis conocida del shell como una secuencia de llamadas al sistema operativo.
