---
summary: "Prototipo en Python que reúne preguntas y soluciones de MeuBernoulli en materiales de estudio en PDF."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

mbsh convierte un flujo recurrente de material de estudio en un shell interactivo Python. Construí el prototipo alrededor de mENEM, una utilidad para elegir simulacros y materias en MeuBernoulli, seleccionar preguntas según aciertos e indicadores de dificultad y recopilar imágenes de enunciados y soluciones.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

La navegación usa pyppeteer, las imágenes se descargan con Requests y Pillow las convierte en páginas PDF. Un despachador asíncrono de comandos conecta estas etapas con configuración, historial y un shell anidado. La generación del documento coloca primero las preguntas seleccionadas y después sus soluciones, apoyando un flujo de práctica seguido de revisión.

<h2 id="es-results" aria-label="Resultados">./results</h2>

El principal reto fue coordinar estado del navegador, autenticación y salida local entre varios comandos. El prototipo conectó automatización asíncrona con generación de documentos y puso de relieve compromisos de fiabilidad en integraciones basadas en páginas. La implementación aún tiene limitaciones de procesamiento de argumentos e inicialización por lotes, y sus selectores dependen de la estructura de la plataforma.
