---
summary: "Aplicación de terminal en C++ para juegos de mesa, jugadores y estadísticas de partidas."
role: "Diseñé las interacciones entre clases e implementé y probé las clases Sistema y Xadrez."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Nuestro equipo construyó una aplicación de terminal en C++ que reúne registro de jugadores, partidas de juegos de mesa y resultados persistentes. Reversi y Conecta Cuatro comparten la plataforma con Tres en Raya y un prototipo simplificado de ajedrez, usando una interfaz abstracta para separar comportamientos comunes de las reglas de cada juego.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Mi contribución se centró en la arquitectura y las interacciones entre clases. Creé, implementé y probé `Sistema`, que coordina jugadores, ejecución de partidas, comandos y persistencia en archivos. También desarrollé y probé `Xadrez`, incluyendo la lectura de jugadas y los movimientos de las piezas dentro de las reglas simplificadas del prototipo.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Un reto de diseño fue definir interfaces de juegos integradas en el sistema que siguieran siendo comprobables de forma independiente. Esa separación conectó herencia y polimorfismo con decisiones prácticas sobre responsabilidades, excepciones y flujos de entrada y salida. El trabajo reforzó el diseño modular y el desarrollo colaborativo, apoyados por pruebas con doctest y documentación con Doxygen.
