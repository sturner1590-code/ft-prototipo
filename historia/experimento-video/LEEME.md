# Experimento: video y mosaico de la transformación

Sección **Capítulo 5 · Causas** de `historia/index.html`. Muestra la renovación de la **Secundaria Fortunato Gutiérrez Cruz** (Nueva Rosita, Coahuila), donada por **Fernando Turner Dávila**. Se renovó toda la escuela: fachada, ventanas, pisos, pintura, equipo, bancas y pizarrones.

## Archivos
- `preview.html`: página de prueba. Ábrela con Live Server.
- `seccion.html`: el bloque que va dentro de `<section id="causas">`.
- `transformacion.css`: estilos. Usan las variables de `historia.css` (`--pet`, `--ocre`, `--serif`, `--sans`).
- `transformacion.js`: JavaScript sin librerías.
  - Opción A: un video de 12 escenas, de unos 4.5 s cada una. En cada espacio, un barrido dorado pasa del antes al después.
  - Opción B: un mosaico de 6 recuadros que se transforman solos.
  - Se pausa cuando no está en pantalla y respeta `prefers-reduced-motion`.

Las fotos salen de `img/secundaria/` y la ruta la da `data-base` en `<section class="tx">`. Las escenas y los textos están en el arreglo `SCENES` de `transformacion.js`. Las parejas del mosaico están en los atributos `data-a` y `data-b` de `seccion.html`.

## Para integrarlo en historia/index.html
1. Reemplaza `<div class="ba2"> … </div>` por el bloque `<section class="tx" …> … </section>` de `seccion.html`, sin los comentarios. Deja `data-base="../img/secundaria/"`.
2. En el `<head>`, después de `historia.css`: `<link rel="stylesheet" href="experimento-video/transformacion.css">`
3. Antes de `</body>`, después de `historia.js`: `<script src="experimento-video/transformacion.js"></script>`

## Pendientes / ideas
- Varias fotos `.jpeg` pesan hasta 1 MB. Conviene convertirlas a `.webp` de unos 1400 px.
- La foto de la fachada renovada (`Secundaria despues.jpg`) es una panorámica muy angosta y se recorta en formato 16:9. Hace falta una foto de la fachada más alta.
- Faltan fotos del "después" de la cancha y de la jardinera.
- Se pueden meter clips de Higgsfield (IA) como escenas extra del video.
