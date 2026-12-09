---
summary: "Sistema de ordenación en C++ que crea varios índices de punteros sin mover los registros originales."
role: "Diseñé e implementé individualmente el modelo de registros, el lector de archivos, los índices por punteros y las rutinas reutilizables de ordenación."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Una base puede contar historias distintas según su ordenación. Para Pointer Sisters, construí una aplicación C++ que lee registros xCSV y produce vistas ordenadas por nombre, CPF y dirección, manteniendo los registros en una única asignación compartida.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Implementé tres índices por punteros y rutinas reutilizables de Insertion Sort, Merge Sort y QuickSort híbrido. Los punteros de función eligen el algoritmo y los punteros a miembros eligen el campo de comparación, permitiendo que la misma infraestructura atienda las tres vistas. La rutina híbrida usa Insertion Sort en particiones pequeñas; las comprobaciones de lectura y el manejo de errores cubren campos vacíos, acceso a archivos y fallos de asignación.

<h2 id="es-results" aria-label="Resultados">./results</h2>

Mantener tres ordenaciones independientes sobre almacenamiento compartido exigió cuidado con los punteros y la vida de las asignaciones. El trabajo profundizó mi comprensión de indirección, reutilización de algoritmos y del equilibrio entre mover datos y seguir punteros, conectando teoría de ordenación, gestión de memoria y localidad de referencia.
