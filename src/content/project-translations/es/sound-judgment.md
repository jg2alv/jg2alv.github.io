---
summary: "Estudio de clasificación de canciones de Spotify con atributos acústicos y etiquetas basadas en popularidad."
role: "Preparé los datos y el objetivo derivado de popularidad para clasificación acústica, con análisis exploratorio y comprobaciones de calidad."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

¿Los atributos acústicos distinguen un éxito de una pista de nicho? Nuestro equipo exploró clasificación binaria con Spotify Tracks Dataset, usando etiquetas definidas por popularidad y comparando instrucciones estándar para un LLM con un enfoque guiado por eficiencia, escalabilidad, usabilidad y accesibilidad. Además de elegir un clasificador, queríamos examinar cómo las restricciones explícitas cambiaban las recomendaciones y dónde la revisión humana seguía siendo esencial.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

Examiné distribuciones y correlaciones, comprobé datos ausentes y pistas repetidas y preparé las entradas acústicas. El trabajo incluyó deduplicación por artista y nombre de pista, definición del objetivo Hit/Niche mediante popularidad, eliminación de identificadores y de la columna que originó el objetivo y escalado robusto conservando extremos acústicos legítimos. Esto destacó cómo definir etiquetas y excluir contexto artístico y de marketing afecta al desequilibrio y a los límites de la pregunta.

El enfoque guiado explicitó costes computacionales y riesgos metodológicos, priorizando una referencia ligera de regresión logística y configuraciones acotadas de Random Forest. No fue siempre mejor: la respuesta básica sugirió SHAP, omitido en la guiada pese al objetivo de accesibilidad. Las dos propuestas iniciales trataron insuficientemente el desequilibrio, mostrando que citar principios de IA responsable no garantiza una implementación completa.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El flujo final combinó Random Forest y XGBoost, pesos por clase, validación cruzada estratificada y visualizaciones de importancia de atributos y SHAP. Examinar exhaustividad y F1 junto a la exactitud reveló cómo una puntuación aparentemente fuerte podía ocultar éxitos no detectados. Mi principal aprendizaje fue que la asistencia útil de un LLM depende de traducir pautas en decisiones de datos verificables y confrontar recomendaciones con la distribución real, sin presuponer la superioridad del enfoque guiado.
