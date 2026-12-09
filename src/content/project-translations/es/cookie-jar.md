---
summary: "Tienda de galletas con carrito de compras y pedidos a través de WhatsApp."
role: "Implementé el carrito en el frontend y el backend, desarrollé la finalización de pedidos por WhatsApp y escribí pruebas para ambas funciones."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Nuestro equipo desarrolló una tienda en línea para De Mala e Cuia, un negocio familiar de galletas, convirtiendo un trabajo de ingeniería de software en una aplicación práctica de ventas. El sistema combina HTML, CSS y JavaScript con un backend Node.js/Express y PostgreSQL para integrar catálogo, carrito y pedidos por WhatsApp.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Me encargué del carrito en el frontend y el backend, de la finalización por WhatsApp y de las pruebas de ambas funciones. El carrito permite añadir y eliminar productos, ajustar cantidades en gramos y calcular subtotales, estimaciones de envío y totales. En el servidor, el flujo valida los artículos enviados, consulta los precios actuales del catálogo y almacena el pedido y sus artículos en una transacción PostgreSQL.

La principal preocupación de integración fue mantener coherentes el estado del carrito, los precios y el pedido final entre navegador y servidor. La finalización usa los datos devueltos por el servidor para preparar un mensaje de WhatsApp que el cliente revisa y envía. Escribí pruebas de operaciones y totales del carrito, envío y validación de pedidos, manejo de errores y formato del mensaje, con Jest y escenarios de navegador en Playwright.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El principal aprendizaje fue la práctica con herramientas y métodos de ingeniería de software, especialmente historias de usuario. Convertir la necesidad de crear un carrito en comportamientos específicos conectó requisitos, implementación y pruebas. El modelado UML y el backend en capas explicitaron responsabilidades e integraciones. Aplicar estas prácticas a un negocio familiar les dio un propósito concreto más allá del aula.
