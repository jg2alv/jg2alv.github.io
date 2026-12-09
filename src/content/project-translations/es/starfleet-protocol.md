---
summary: "Juego de batallas de naves en C con cliente, servidor y protocolo TCP propio."
role: "Implementé el protocolo TCP cliente-servidor, las reglas de combate y la gestión del estado de sesión en C."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Starfleet Protocol convierte una batalla de naves en terminal en una aplicación de redes. Construí un cliente y un servidor C con sockets TCP POSIX: el jugador elige maniobras en el cliente mientras el servidor elige una acción opuesta y resuelve el enfrentamiento. La conexión admite IPv4 e IPv6.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Un protocolo propio transporta solicitudes de acción, resultados de batallas, valores de vida, actualizaciones de inventario y eventos de cierre. Las reglas de combate son deterministas una vez conocidas ambas acciones, separando decisiones de juego de la aleatoriedad de la jugada rival. La sesión sigue daño, turnos, torpedos y escudos hasta destrucción o huida.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El proyecto reúne diseño de protocolos y gestión de estado. Cliente y servidor deben coincidir en formato de mensajes, siguiente evento y cierre de sesión. Esto hace que la separación entre transporte, lógica del juego e interacción del usuario sea una preocupación central de diseño.
