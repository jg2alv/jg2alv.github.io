---
summary: "Simulador de eventos discretos en C++ para colas hospitalarias, asignación de recursos y tiempos de espera."
role: "Implementé individualmente los modelos de paciente y procedimiento, colas enlazadas, planificador con min-heap y ciclo de simulación orientado a eventos."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

¿Qué sucede con la espera cuando los pacientes compiten por recursos hospitalarios limitados? Critical Queue explora esta pregunta con una simulación de eventos discretos en C++ que sigue a los pacientes desde el ingreso y triaje hasta la consulta, los procedimientos adicionales y el alta.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Construí los modelos de pacientes y procedimientos, colas FIFO enlazadas y un planificador con min-heap propio. Tras el triaje, tres niveles de urgencia determinan la cola atendida primero; las unidades disponibles de cada procedimiento limitan las atenciones simultáneas. La simulación avanza directamente al siguiente evento, desempata horarios mediante identificadores de pacientes y genera informes individuales que separan tiempo total en el hospital, tratamiento y espera.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Coordinar transiciones de estado, orden de eventos y asignación de recursos exigió coherencia con el tiempo simulado en cada decisión. La implementación profundizó mi comprensión de planificación por prioridades y estructuras dinámicas y mostró cómo un modelo bien definido facilita examinar la relación entre capacidad de atención y tiempo de espera.
