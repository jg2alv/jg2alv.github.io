---
summary: "Prototipo para seguir precios de una lista de Amazon y visualizar su historial."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

AmazonPriceTracker explora un flujo para seguir los precios de productos en una lista de deseos compartida de Amazon. El código de automatización del navegador recorre la lista y extrae precios, identificadores, enlaces, imágenes, información de autoría y otros campos de los productos.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

La persistencia se diseñó en torno a registros organizados por fecha en un archivo JSON local. Un componente agrupa las observaciones por producto y dibuja historiales de precios con Matplotlib; un argumento de solo lectura accede directamente a los datos ya recopilados.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El repositorio es un prototipo inacabado. Demuestra el recorrido previsto entre la extracción en el navegador, el historial local estructurado y la comparación visual, pero hay defectos de inicialización y de conciliación de los artículos que deben corregirse antes de considerar funcional el flujo completo.
