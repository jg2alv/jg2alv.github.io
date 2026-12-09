---
summary: "Experimento en Python que genera combinaciones de píxeles y estima cantidades de imágenes y almacenamiento."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

oracle convierte una cuadrícula diminuta de píxeles en un experimento de combinatoria. Construí un generador Python que crea imágenes Pillow a partir de productos cartesianos de colores, usando valores RGB completos o una paleta de blanco y negro.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Una función separada calcula el tamaño de la paleta elevado al número de píxeles. El estimador de almacenamiento crea tres JPEG de muestra y multiplica su tamaño codificado medio por el recuento teórico, mientras el generador guarda imágenes con nombres basados en UUID.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El principal aprendizaje fue separar el espacio de búsqueda teórico de su representación práctica. Pequeños aumentos de la cuadrícula causan crecimiento exponencial y la compresión JPEG hace que enumerar píxeles exactos sea distinto de producir archivos guardados diferentes. El prototipo también expone límites de indexación de cuadrículas rectangulares e inicialización de la carpeta de salida, concentrando su utilidad en experimentos con cuadrículas cuadradas diminutas.
