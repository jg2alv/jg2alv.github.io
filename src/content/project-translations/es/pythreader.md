---
summary: "Herramienta de línea de comandos en Python para unir PDF y eliminar páginas seleccionadas."
role: "Implementé el flujo local de unión y filtrado de PDFs, incluyendo procesamiento de argumentos y validación de páginas seleccionadas."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

pythreader convierte una tarea recurrente de edición de documentos en un flujo local de línea de comandos. Combina PDFs en el orden indicado, guarda el documento unido y solicita páginas para excluir de una segunda copia. Construí la herramienta como alternativa a servicios en línea para estas ediciones rutinarias.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Con pypdf separé el proceso en dos pasadas: unir archivos y seleccionar las páginas conservadas. La interfaz recibe números de página que empiezan en uno, relativos al documento combinado, y los convierte en índices tras comprobar que son numéricos y están dentro de los límites.

<h2 id="es-results" aria-label="Resultados">./results</h2>

La principal preocupación fue mantener referencias de páginas coherentes después de unir varios documentos. El trabajo conectó procesamiento de argumentos, validación de entrada y manipulación práctica de documentos en una herramienta pequeña con un propósito concreto. La versión actual usa nombres de salida fijos y selección estricta por comas, dejando margen para destinos configurables y una entrada más flexible.
