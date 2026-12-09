---
summary: "Análisis de cestas de compra para descubrir productos adquiridos juntos con frecuencia."
role: "Responsable de comprender y preparar los datos: diagnóstico de calidad, limpieza, construcción de transacciones y comparación crítica de las recomendaciones del LLM."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Los historiales de compra esconden relaciones que los totales de ventas no muestran. Nuestro equipo aplicó minería de patrones frecuentes a Online Retail II para identificar productos comprados juntos, extrayendo reglas de asociación con FP-Growth y examinando soporte, confianza, lift y convicción. También comparamos la asistencia básica de un LLM con un enfoque guiado por eficiencia, escalabilidad, usabilidad y accesibilidad.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Mi responsabilidad fue comprender y preparar los datos. Examiné valores ausentes, descripciones inconsistentes, cancelaciones y la larga cola de artículos comprados con poca frecuencia. Organicé la limpieza y las transacciones por facturas y códigos estables de productos, eliminé compras inválidas e identificadores de clientes innecesarios y conservé descripciones para que las reglas fueran legibles. La presencia binaria de artículos mantuvo la representación alineada con la pregunta sobre qué se compraba junto.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El enfoque básico ya proponía una estructura viable de cestas, pero las respuestas guiadas explicitaron decisiones de filtrado, pérdida de información y documentación. En la comparación de modelos, ese énfasis también desplazó la atención de Apriori como opción predeterminada hacia FP-Growth y presentaciones adecuadas para lectores no técnicos. Corregimos sugerencias que ampliaban innecesariamente la tarea, como discretizar cantidades, y tratamos el filtrado de artículos raros como una decisión documentada con costes y beneficios.

El principal aprendizaje fue que las pautas explícitas pueden orientar un LLM hacia restricciones prácticas sin validar automáticamente sus recomendaciones. La revisión humana siguió siendo esencial para mantener el foco, comprobar parámetros y distinguir asociaciones útiles de patrones limitados a colecciones temáticas. Las recomendaciones más claras ayudaron al equipo a razonar sobre el flujo, pero sus supuestos todavía necesitaban verificación.
