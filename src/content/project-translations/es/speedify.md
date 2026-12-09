---
summary: "Prototipo de extensión en JavaScript que añade velocidades adicionales de reproducción a YouTube."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

speedify explora una ampliación pequeña y específica de la interfaz del reproductor de YouTube. Construí un script de contenido JavaScript que define ocho velocidades adicionales, de 2,25× a 4× en incrementos de 0,25×, y las inserta en el menú de configuración existente.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Con jQuery incluido en el proyecto, el script espera los controles, sigue el menú de velocidad y crea opciones enfocables con roles de menú de selección única. Elegir una velocidad actualiza `playbackRate`, el estado seleccionado del menú y la etiqueta mostrada.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El proyecto profundizó mi comprensión del ciclo de vida de scripts de contenido, manipulación dinámica del DOM y sincronización de interfaz y reproducción. El reto principal es la reconstrucción de controles por el reproductor: referencias y eventos deben seguir siendo válidos tras esos cambios. La implementación guardada usa Manifest V2 y selectores históricos en inglés; actualizar la compatibilidad forma parte de evolucionar el prototipo.
