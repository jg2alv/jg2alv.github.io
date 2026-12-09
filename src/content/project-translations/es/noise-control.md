---
summary: "Estudio de privacidad diferencial en aprendizaje federado con datos desiguales entre clientes."
role: "Ayudé a definir el tema de investigación, ejecuté experimentos en Flautim, interpreté resultados y propuse nuevos experimentos de privacidad diferencial en aprendizaje federado."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Nuestro equipo investigó cómo los mecanismos de privacidad diferencial afectan al aprendizaje federado cuando los clientes tienen distribuciones de datos distintas. Con Python, PyTorch, Flower y Flautim entrenamos un clasificador de ropa Fashion-MNIST usando Federated Averaging y particiones de clientes basadas en Dirichlet. Comparamos entrenamiento sin mecanismos de privacidad con recorte fijo y adaptativo en el servidor, con ruido gaussiano, bajo la hipótesis de un servidor de confianza.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Ayudé a definir el tema y me encargué de ejecutar los experimentos en Flautim, plataforma desarrollada por FutureLab, laboratorio al que pertenezco. Interpreté trayectorias de exactitud, macro-F1 y pérdida, examiné diferencias entre clientes y propuse experimentos adicionales de privacidad diferencial en aprendizaje federado. Esto conectó la pregunta de investigación con experimentación práctica y análisis crítico de resultados.

En las ejecuciones documentadas en el informe, el recorte fijo con C = 1,0 fue competitivo con la referencia heterogénea sin privacidad; C = 5,0 y la configuración adaptativa probada tuvieron un rendimiento sustancialmente peor. Estas observaciones destacaron la interacción entre heterogeneidad, recorte y ruido, sin establecer una regla general de que el ruido mejora el aprendizaje o de que el enfoque adaptativo es inferior.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El proyecto aportó experiencia práctica con Flower y experimentación federada y profundizó mi comprensión del equilibrio entre privacidad y utilidad. Un aprendizaje importante fue distinguir observaciones experimentales de garantías formales: la exactitud por sí sola no establece un presupuesto de privacidad y las conclusiones deben permanecer vinculadas a la configuración probada.
