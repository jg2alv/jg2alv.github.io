---
summary: "Prototipo de extensión en JavaScript que suma la duración de los vídeos cargados en listas de YouTube."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

timefy añade un resumen de duración a las playlists de YouTube. Construí un script de contenido JavaScript que lee los tiempos de las miniaturas cargadas, convierte formatos de minutos y horas a segundos y los agrega en un total.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Con jQuery, el script inserta el resultado en el área de estadísticas de la playlist y añade una ayuda con el total bruto en segundos. Conecté el recálculo al desplazamiento para incluir entradas cargadas después y reutilicé el elemento de resumen en las actualizaciones.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El principal aprendizaje fue tratar el DOM como una vista parcial de datos cambiantes: los vídeos todavía no cargados no entran en el total. El trabajo conectó lectura de duraciones, agregación y actualización de interfaz y expuso casos extremos de formato al pasar de hora y de ciclo de vida de la página. Manifest V2 y selectores históricos delimitan la actualización de compatibilidad necesaria para evolucionar el prototipo.
