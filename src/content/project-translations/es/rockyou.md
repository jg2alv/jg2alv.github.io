---
summary: "Experimento en Python para generación exhaustiva de cadenas y estimación de recursos."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

rockyou explora lo rápido que un alfabeto pequeño se convierte en un gran espacio de búsqueda. Implementé un generador Python que enumera productos cartesianos en un intervalo inclusivo de longitudes, con controles separados para elegir el alfabeto y dar formato a la salida.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El núcleo usa `itertools.product` para producir tuplas de caracteres de forma perezosa. Una capa las une en cadenas con prefijos, sufijos y separadores opcionales, mientras un estimador calcula combinaciones, aproxima el tamaño de salida y extrapola el tiempo de generación a partir de una muestra local temporal.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El aprendizaje central fue que un generador compacto no vuelve barata una carga exponencial. El proyecto conectó funciones generadoras, recuento combinatorio y costes de escritura en archivos, incluyendo la diferencia entre estimación y medición. La CLI actual tiene un error tipográfico en la validación de longitudes que impide el uso normal y la escritura aún añade un consumo de memoria evitable.
