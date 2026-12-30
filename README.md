# georgetala.github.io

Portafolio de Jorge Talavera. Sitio estático publicado con GitHub Pages en https://georgetala.github.io/

## Dónde está cada cosa

| Ruta | Qué es |
|---|---|
| `js/data.js` | **Todo el contenido**: textos en español e inglés, habilidades, categorías, proyectos, hobbies, países visitados, enlaces (LinkedIn, GrabCAD, YouTube) y tu foto. Es el único archivo que hay que tocar para actualizar la página. |
| `img/<id-del-proyecto>/` | Fotos de cada proyecto. |
| `media/` | Videos cortos (MP4). |
| `demos/` | Demos en vivo, como el gemelo digital. |
| `index.html`, `proyecto.html` | Portada y plantilla de la página de proyecto. No hace falta editarlos. |
| `css/site.css`, `js/site.js` | Diseño y lógica. |
| `js/maqueta.js`, `js/globo.js` | Maquetas 3D de la portada y globo de Viajes, ya compilados. Sus fuentes están en `src/`. |
| `portfolio-*.html` | Redirecciones desde las direcciones del sitio anterior, para que los enlaces viejos sigan funcionando. |

## Cambiar un texto

Abre `js/data.js`, busca el texto y cámbialo. Cada texto tiene su versión `es` y `en`.

## Añadir un proyecto

1. Crea la carpeta `img/<id>/`, por ejemplo `img/linea-empaque/`, y pon ahí las fotos. Sirven JPG, PNG o WebP; mejor si miden 1600 px o menos del lado largo.
2. En `js/data.js`, dentro de `projects`, copia un proyecto existente y cambia:
   - `id`: el mismo nombre de la carpeta (sin espacios ni acentos).
   - `year` (año de ejecución), `title`, `context`, `role`, `discipline`, `summary`, `body`, `results`.
   - `tags`: categorías para los filtros (`mant`, `aero`, `mec`, `sim`, `ges`, `soft`; se definen en `categories`).
   - `cover`: la imagen de la tarjeta. Si es un render con fondo blanco, añade `coverFit: true`.
   - `media`: las imágenes y videos de la página del proyecto, cada uno con su pie de foto. El primero sale grande arriba.
3. El orden de la lista es el orden en la portada. El que tenga `featured: true` sale grande arriba de la cuadrícula.

Tipos de imagen en `media`:
- `plan: true`: dibujo con fondo transparente (los aviones).
- `fit: true`: render con fondo blanco; se muestra completo, sin recortar.
- Sin nada: foto normal.
- `tall: true`: imagen o video vertical; ocupa una columna angosta.

## Hobbies

La sección Hobbies sale de `hobbies` en `data.js`. Cada grupo (Videojuegos, Minecraft, Cine) es una fila con su título, sus datos y sus tarjetas.

Cada tarjeta es un enlace:

- `icon`: el logo de la tarjeta: `'steam'`, `'letterboxd'`, `'swords'` (espadas), `'pickaxe'` (pico), `'youtube'`, `'linkedin'`, `'grabcad'` o `''` para ninguno.
- `kind`: la línea pequeña, en `es` y `en` (por ejemplo, «Perfil de Steam»).
- `label`: el texto grande (por ejemplo, tu usuario).
- `href`: la dirección. Una tarjeta **sin** `href` sale con borde y el texto «Próximamente», como la del mundo survival. Cuando su página exista, añade `href` (por ejemplo `'minecraft.html'`) y un `label`.

Los datos (`facts`) son pares de etiqueta y valor bajo el título del grupo. Los números sin comillas se escriben solos con separador de miles (`1384` sale como 1,384); los años y el texto van entre comillas (`'2013'`). `factsNote` es la nota pequeña de debajo; las estadísticas de Overcast no se actualizan solas, así que cámbialas a mano cuando quieras y actualiza la fecha de la nota.

El grupo Videojuegos tiene dos piezas más:

- `hours`: horas jugadas por juego (`title` y `value`); salen como barras, de más a menos.
- `screen`: la pantalla de tubo junto a la tarjeta de Steam, con la actividad reciente: `recent` son las horas de las últimas 2 semanas y cada juego lleva `achievements` (`[conseguidos, total]`, sale como una barra de segmentos), `last` (la última vez que se jugó, como `'2026-12-24'`) y `href` (su página en Steam).

El grupo Cine tiene dos piezas más:

- `ratings`: cuántas películas calificaste con 1, 2, 3, 4 y 5 estrellas en Letterboxd (`[0, 0, 10, 24, 46]`); salen como barras con su número.
- `reel`: la tira de película de 35 mm junto a la tarjeta, con hasta 4 películas (`title`, `year` y `href`, la página de la película en Letterboxd). Cada fotograma abre su película. En el tema oscuro la tira se ve como un negativo.

Igual que las de Overcast, las cifras de Steam y Letterboxd no se actualizan solas: cámbialas cuando quieras y actualiza la fecha de la nota.

Para otro hobby, copia un grupo entero y cambia `id` y `title`; si quieres, añade `text` con una línea bajo el título. Si la lista queda vacía, la sección y su enlace del menú se ocultan solos.

## Viajes

Los países visitados están en `travel.countries` de `data.js`, con su código ISO de dos letras: `'MX'` México, `'US'` Estados Unidos, `'DE'` Alemania, `'PT'` Portugal, `'GB'` Reino Unido, `'JP'` Japón… (la lista completa está en https://es.wikipedia.org/wiki/ISO_3166-1). Al añadir uno, el contador, su nombre en los dos idiomas y el globo se actualizan solos. El orden de la lista es el orden en la página.

La sección tiene dos vistas, globo y mapa. Para abrirla directamente en una: `?viajes=mapa` o `?viajes=globo`. El globo gira solo, se arrastra y, al pasar por un país de la lista, gira hasta él (con «reducir movimiento» activado en el sistema, se queda quieto). Los colores del mapa son las variables `--map-*` al inicio de `css/site.css`.

El globo es `js/globo.js`, hecho con d3-geo a partir de `src/globo.src.js` y del mapa del mundo `src/mundo.json` (Natural Earth 1:110m, dominio público). Si editas la fuente, vuelve a generarlo con:

```
npm install d3-geo topojson-client esbuild
npx esbuild src/globo.src.js --bundle --minify --format=iife --global-name=Globo --outfile=js/globo.js
```

`src/mundo.json` solo hay que regenerarlo si cambias el mapa base: las instrucciones están al inicio de `src/mundo.build.mjs`.

## Tema claro y oscuro

El botón junto al idioma cambia entre claro y oscuro y recuerda la elección en ese navegador. La primera vez se usa el tema del sistema. Para ver uno directamente: `?tema=claro` o `?tema=oscuro` al final de la dirección. Los colores de cada tema están al inicio de `css/site.css` (el morado es `--accent`).

## Portada

La maqueta 3D se elige en `data.js`, en `hero.model`: `'avion'`, `'fabrica'` o `''` para no mostrar ninguna. Para probar la otra sin tocar nada, abre `https://georgetala.github.io/?maqueta=fabrica`.

Las maquetas están en `js/maqueta.js`, hecho con three.js a partir de `src/maqueta.src.js`. Si editas la fuente, vuelve a generarlo con:

```
npm install three esbuild
npx esbuild src/maqueta.src.js --bundle --minify --format=iife --outfile=js/maqueta.js
```

## Después de publicar un cambio

Los navegadores guardan el CSS y el JS en caché. Para que nadie vea una mezcla de versión vieja y nueva, cada vez que cambies `css/` o `js/` sube el número `?v=` en `index.html`, `proyecto.html` y `404.html`, y `version` en `hero` dentro de `data.js`.

## Redes

Los botones de contacto salen de `links` en `data.js`. Los logos de LinkedIn, YouTube, Steam y Letterboxd son de Font Awesome Free (licencia CC BY 4.0); las espadas y el pico, de Lucide (licencia ISC).

## Demo del gemelo digital

La demo vive en `demos/gemelo/index.html` y solo debe llevar datos de la planta ficticia. El botón «Abrir la demo» aparece cuando en `data.js` el proyecto `gemelo-digital` tiene `demo.ready: true`.

## Ver los cambios antes de publicar

Abre `index.html` con doble clic. Para verlo igual que en internet, desde esta carpeta:

```
python -m http.server
```

y entra a http://localhost:8000

## Publicar

En GitHub Desktop: escribe un resumen en **Summary**, pulsa **Commit to main** y luego **Push origin**. GitHub Pages actualiza la página en uno o dos minutos.
