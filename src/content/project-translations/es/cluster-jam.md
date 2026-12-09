---
summary: "Agrupamiento de canciones de Spotify con MiniBatchKMeans y perfiles musicales interpretables."
role: "Exploré la calidad de los datos y las distribuciones de atributos y preparé los datos de Spotify para el agrupamiento."
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

Agrupar canciones por su sonido no equivale a recuperar sus géneros. Nuestro equipo exploró el agrupamiento no supervisado de pistas de Spotify con Python, pandas y scikit-learn, comparando recomendaciones básicas de un LLM con un enfoque guiado explícitamente por principios de IA responsable. Me encargué de comprender y preparar los datos: distribuciones, valores ausentes, pistas repetidas, identificadores y escalas desiguales de atributos musicales antes del modelado.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

La comparación se centró en eficiencia, escalabilidad, usabilidad y accesibilidad. El enfoque básico ya recomendaba estandarización, PCA opcional y resúmenes de las características de los grupos. Las instrucciones guiadas explicitaron restricciones computacionales y necesidades de comunicación: reforzaron MiniBatchKMeans, redujeron la prioridad del agrupamiento jerárquico costoso y añadieron gráficos de radar a los mapas de calor para facilitar la interpretación de perfiles acústicos. En la preparación también ampliaron la discusión sobre sesgo comercial, valores atípicos y el equilibrio entre reducción de dimensionalidad e interpretabilidad.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El flujo final del equipo combinó StandardScaler, PCA conservando el 90% de la varianza y MiniBatchKMeans con 15 grupos. Leímos las métricas internas junto a visualizaciones de perfiles de atributos y distribuciones de géneros, sin tratarlas como medida única de utilidad. La silueta baja destacó la superposición de grupos y la necesidad de presentarlos como perfiles musicales exploratorios, sin afirmar categorías definitivas o un sistema de recomendación validado.

El principal aprendizaje fue que las pautas cambiaron más las prioridades del LLM que los criterios de evaluación: ambos enfoques propusieron las mismas métricas centrales, pero el guiado conectó mejor los algoritmos y la presentación con las restricciones del proyecto. Mi preparación también reforzó que las recomendaciones sobre extremos, codificación de atributos y pérdida de información necesitan revisión humana; una respuesta más detallada no siempre es la mejor para la base.
