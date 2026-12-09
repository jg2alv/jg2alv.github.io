---
summary: "Acortador de URLs con backend en Express y almacenamiento en MongoDB."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

bytely implementa el flujo central de un acortador de URLs: enviar un destino, almacenar un identificador compacto y abrir la dirección original mediante un enlace corto. Conecté una interfaz que comprueba la sintaxis de las URLs y envía destinos mediante Fetch a un backend Express, con integración del portapapeles y respuesta visual para los enlaces generados.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El backend utiliza vistas Mustache y modelos Mongoose para almacenar destinos e identificadores en MongoDB. El controlador deriva candidatos de sumas de comprobación Adler-32, vuelve a intentarlo mientras haya registros coincidentes y guarda el nuevo enlace. Abrir un identificador almacenado renderiza una página cuyo JavaScript navega al destino.

<h2 id="es-results" aria-label="Resultados">./results</h2>

La implementación reúne operaciones asíncronas de base de datos, plantillas renderizadas en el servidor y eventos del navegador en un flujo completo. También muestra la diferencia entre comprobar colisiones en la aplicación y garantizar unicidad en la base de datos. La validación de destinos en el servidor, un manejo de errores más robusto y un índice único son próximos pasos concretos para producción.
