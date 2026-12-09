---
summary: "Prototipo de automatización de navegador en Python para recopilar y exportar contenido de Instagram."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

scrapegram explora cómo la automatización del navegador convierte páginas de perfiles en colecciones estructuradas de enlaces multimedia. Construí una CLI Python con Pyppeteer para desplazar perfiles de Instagram, seguir grupos de publicaciones descubiertos e inspeccionar posts en busca de URLs de fotos, vídeos y carruseles.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Los enlaces pueden mostrarse en el terminal, añadirse a una exportación de texto o descargarse con Requests. Añadí rutas de salida configurables y nombres secuenciales, basados en UUID o derivados del origen, además de tipos de error para perfiles no disponibles, cuentas privadas y fallos de solicitudes multimedia.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El trabajo conectó control asíncrono del navegador, diseño de CLI y escritura de archivos por flujo. También expuso restricciones de fiabilidad: selectores históricos y esperas sin límite fragilizan la automatización, mientras las operaciones bloqueantes en el ciclo de eventos muestran la diferencia entre sintaxis asíncrona y ejecución concurrente. El resultado es un prototipo histórico con aprendizajes sobre tiempos de espera, cierre del navegador y adaptación a interfaces dinámicas.
