---
summary: "Simulación en C que envía equipos de drones a alertas de deforestación mediante UDP."
role: "Implementé mensajes UDP, despacho basado en Dijkstra e hilos POSIX sincronizados en el cliente en C."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Deforestation Patrol conecta monitoreo ambiental, procesamiento concurrente y algoritmos de grafos en un sistema simulado de respuesta en la Amazonía Legal brasileña. Desarrollada en C, la aplicación intercambia mensajes UDP entre un cliente que simula sensores y misiones de drones y un servidor que coordina las alertas. Admite IPv4 e IPv6.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

El servidor representa ciudades y rutas de vuelo mediante un grafo ponderado. Para cada alerta, Dijkstra identifica el equipo disponible más cercano, teniendo en cuenta los equipos ocupados en otras misiones. Un protocolo binario transporta telemetría, órdenes de despacho, confirmaciones y mensajes de finalización para conectar monitoreo y respuesta en un ciclo común.

<h2 id="es-results" aria-label="Resultados">./results</h2>

En el cliente, cuatro hilos POSIX separan monitoreo, telemetría, recepción de despachos y simulación de misiones. El estado compartido y los mutexes sincronizan estas actividades. El proyecto reúne protocolos de comunicación, decisiones de caminos mínimos y coordinación entre flujos independientes, sin depender de sensores ni drones físicos.
