---
summary: "Prototipo de automatización de navegador en Python para lecciones de noruego en Duolingo."
role: ""
---
<h2 id="es-problem" aria-label="Problema">./problem</h2>

streakpy explora automatización del navegador para una lección de práctica de noruego en Duolingo, originalmente con el objetivo de mantener una racha de estudio. Usa Pyppeteer para gestionar la página de la lección y otra de Google Traductor, introducir traducciones y saltar los ejercicios de habla o escucha compatibles.

<h2 id="es-contribution" aria-label="Mi contribución">./contribution</h2>

La configuración del idioma guarda la URL de práctica, el código de traducción y un diccionario de excepciones. Al encontrar una corrección, el script captura la respuesta esperada y la guarda para uso futuro, creando un pequeño ciclo persistente de respuesta en lugar de repetir indefinidamente el mismo fallo.

<h2 id="es-results" aria-label="Resultados">./results</h2>

La implementación también guarda capturas del progreso para inspección. Sigue siendo un prototipo histórico de un solo curso: la configuración incluida es únicamente de noruego, la lógica depende de estructuras antiguas de páginas y el repositorio no establece soporte para otros cursos ni mantenimiento fiable de rachas actualmente.
