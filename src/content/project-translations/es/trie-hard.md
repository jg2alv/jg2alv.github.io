---
summary: "Buscador de noticias de la BBC con trie comprimido, consultas booleanas y resultados ordenados."
role: "Diseñé la arquitectura y las rutas del backend, implementé la trie y los algoritmos de recuperación y construí el prototipo inicial de integración del frontend."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Buscar en un archivo de noticias exige más que comparar cadenas. En equipo desarrollé el backend de Centi!, motor Python y Flask para artículos de BBC, definiendo rutas, límites de módulos y flujo de integración. También preparé el prototipo inicial del frontend para desarrollar interfaz y recuperación sobre una estructura compartida.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Implementé la trie comprimida y los algoritmos de recuperación de la aplicación. El índice asocia términos con identificadores de documentos y frecuencias, persiste el árbol en un formato binario propio y guarda metadatos por separado. Las expresiones booleanas se convierten en notación polaca inversa, respetando precedencia de AND/OR y paréntesis; los artículos coincidentes se ordenan por la media de puntuaciones z de frecuencia de términos y se entregan con paginación y fragmentos destacados.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Los retos incluyeron dividir correctamente las aristas de la trie, conservar el índice entre sesiones y conectar la evaluación de consultas con respuestas web utilizables. El proyecto reunió estructuras de datos, análisis de expresiones, clasificación estadística y arquitectura de backend en un flujo completo de recuperación.
