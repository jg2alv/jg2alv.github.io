---
summary: "Editor de línea de comandos en Python para metadatos JSON insertados en archivos MP3 y OGG."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Inspirado en Mr. Robot, morlock trata un archivo de audio como algo más que una banda sonora. Construí una herramienta interactiva en Python que añade una cabecera JSON propia a archivos MP3 y OGG, permitiendo que información estructurada acompañe a la multimedia en el mismo archivo.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

La interfaz gestiona varios archivos cargados y mantiene una selección activa. Implementé comandos para inspeccionar y editar metadatos, cambiar el archivo activo, guardar explícitamente, limpiar datos y eliminar la cabecera. Un comando de asignación por ruta acepta claves de diccionarios e índices de listas, interpretando valores JSON válidos en lugar de tratar toda entrada como texto.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El reto central fue coordinar estado de sesión, ediciones pendientes y la frontera entre cabecera de texto y contenido binario. El proyecto reunió intérprete de comandos Python, serialización y manipulación de archivos por bytes e hizo concreta la diferencia entre verificación de contraseñas y cifrado: bcrypt comprueba contraseñas al cargar archivos protegidos o cambiar su configuración, pero el JSON sigue siendo legible.
