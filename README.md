# domina.patrones — Patrones de diseño de software

Web educativa en español para aprender diseño de software, desde los fundamentos de la Programación Orientada a Objetos hasta los 23 patrones de diseño GoF, con ejemplos realistas, diagramas y código en 8 lenguajes (C#, Python, Java, Go, TypeScript, JavaScript, Rust y PHP).

Construida con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).

![Página de inicio de domina.patrones: «Diseña código que se pueda cambiar sin miedo», con los cuatro temas como un recorrido numerado y los accesos de «Para el camino»](docs/capturas/inicio.png)

## Inicio rápido

```sh
git clone https://github.com/renzoov/domina-patrones.git
cd domina-patrones
npm install
npm run dev        # http://localhost:4321
```

Requiere Node 22 o superior.

## Capturas

### Un curso con cuatro temas

La web se recorre como un curso: arriba, cuatro botones (POO · Principios · 23 patrones · Ejemplos); a la izquierda, el temario del tema con las lecciones estudiadas marcadas. Cada botón abre primero una portada con todas sus lecciones.

![Portada de 23 patrones: las lecciones agrupadas por categoría, con las estudiadas marcadas](docs/capturas/portada-patrones.png)

### Lección de un patrón

Cada patrón explica un caso real, el problema sin el patrón y cómo lo resuelve, con un diagrama de clases interactivo, el código y un cuadro de ejercicios al costado.

![Lección del patrón Strategy: caso real, problema, solución y cuadro de ejercicios](docs/capturas/patron.png)

| Diagrama de clases interactivo | El mismo caso en 8 lenguajes |
| :-: | :-: |
| ![Diagrama de clases del patrón Strategy hecho con Archify](docs/capturas/patron-diagrama.png) | ![Ejemplo de Strategy en Go, con el selector de lenguaje](docs/capturas/ejemplos.png) |

### Principios y patrones que se confunden

| Principios de diseño y SOLID | Patrones que se confunden |
| :-: | :-: |
| ![Lección del principio de Responsabilidad Única](docs/capturas/solid.png) | ![Comparación entre Strategy y State: el caso, la tabla de diferencias y ejercicios](docs/capturas/comparaciones.png) |

### Exámenes, progreso y buscador

| Exámenes con corrección inmediata | Mi progreso |
| :-: | :-: |
| ![Pregunta del examen de patrones respondida, con la explicación y un enlace para repasar](docs/capturas/ejercicios.png) | ![Mi progreso: lecciones estudiadas por tema y resultados de los exámenes](docs/capturas/progreso.png) |

![Buscador abierto con resultados para «deshacer»](docs/capturas/buscador.png)

### En el móvil

<p align="center">
  <img src="docs/capturas/movil-inicio.png" alt="Inicio en un teléfono" width="300">
  &nbsp;&nbsp;
  <img src="docs/capturas/movil-patron.png" alt="Lección del patrón Builder en un teléfono" width="300">
</p>

Las capturas se toman con Playwright sobre el sitio en local.

## Contenido

| Tema | Ruta | Qué incluye |
| :-- | :-- | :-- |
| Inicio | `/` | De qué trata la web, los cuatro temas y los accesos de "Para el camino" |
| POO | `/poo` | Antes de empezar (clases, objetos e interfaces; cómo leer un diagrama de clases), los 4 pilares y las 4 relaciones entre clases: `/poo/bases/[id]`, `/poo/pilares/[id]`, `/poo/relaciones/[id]` |
| Principios | `/principios` | 5 principios de diseño y los 5 de SOLID, con diagrama y código antes y después: `/principios/diseno/[id]`, `/principios/solid/[id]` |
| 23 patrones | `/patrones` | Creacionales, estructurales y de comportamiento (`/patrones/[categoria]/[slug]`) y 6 lecciones de patrones que se confunden (`/patrones/confusiones/[id]`) |
| Ejemplos | `/ejemplos` | Cada patrón escrito de forma idiomática en 8 lenguajes (`/ejemplos/[categoria]/[slug]`), con un selector que recuerda el lenguaje elegido |
| Antipatrones | `/antipatrones` | Code smells, por qué duelen y qué principio o patrón los corrige |
| Exámenes finales | `/ejercicios` y `/ejercicios/[seccion]` | Exámenes de POO, principios de diseño, SOLID y patrones con preguntas al azar y corrección inmediata |
| Mi progreso | `/progreso` | Lecciones estudiadas por tema y sección, y el mejor resultado de cada examen |

El temario de cada botón (secciones, lecciones y su orden) está en `src/data/temario.ts`. Las rutas de la versión anterior (`/fundamentos/poo`, `/principios/diseno`, `/principios/solid`, `/comparaciones`, `/lenguajes/[lenguaje]`) se redirigen en `public/_redirects`, y su `#ancla` abre la lección correspondiente.

El buscador global se abre con **Ctrl+K** (o ⌘K) y busca lecciones, patrones (también por el problema que resuelven), principios, comparaciones, antipatrones, exámenes y ejemplos.

## Ejercicios

Los bancos de preguntas están en `src/contenido/ejercicios/`: 100 de POO (10 por lección), 50 de principios de diseño, 100 de SOLID (20 por principio), 230 de patrones (10 por patrón) y 30 de patrones que se confunden (5 por comparación). Cada fila es `[pregunta, correcta, [3 incorrectas], explicación, código opcional]`.

- Cada lección muestra 5 preguntas al azar de su tema en el cuadro "Ponte a prueba".
- En los exámenes salen 10 de POO, 10 de principios de diseño (2 por principio), 10 de SOLID (2 por principio) y 15 de patrones (5 por categoría). Las preguntas de las comparaciones solo aparecen en sus lecciones. Las cuotas están en `src/contenido/ejercicios/index.ts`.
- El navegador mezcla las alternativas, recuerda las preguntas de los dos últimos intentos para no repetirlas y guarda el mejor resultado (`localStorage`).
- Al compilar se comprueba que no haya ids repetidos, alternativas duplicadas ni temas sin preguntas.
- Para que la respuesta correcta no se delate por su largo, conviene que no sea siempre la alternativa más larga.

## Progreso

Cada lección tiene un botón "Marcar como estudiado". El progreso se guarda en el navegador (`src/lib/progreso.ts`) y se ve en el menú lateral (✓ en cada lección y contador por sección), en las portadas y en `/progreso`.

## Estructura

```text
├── docs/capturas/           # Capturas de este README
├── public/
│   ├── diagrams/            # Diagramas HTML de Archify
│   ├── _redirects           # Rutas de la versión anterior → rutas nuevas (Cloudflare Pages)
│   └── og.png               # Imagen para compartir (npm run generar:og)
├── scripts/
│   ├── ajuste-diagramas.html     # Estilo que se aplica a los diagramas generados
│   ├── check-diagrams.mjs        # Los diagramas no salen cortados
│   ├── generar-diagramas.mjs     # Define y genera los diagramas
│   ├── generar-og.mjs            # Genera public/og.png
│   ├── medir-diagramas.mjs       # Mide el alto de cada diagrama
│   └── verificar-codigo.mjs      # Compila y ejecuta los ejemplos
└── src/
    ├── codigo/<lenguaje>/   # Los 23 ejemplos por lenguaje
    ├── components/          # Buscador, BloqueCodigo, DiagramaArchify, Logo, MarcarEstudiado
    │   └── curso/           # Menú lateral, portadas, lecciones, cuadro de ejercicios, fondo de objetos
    ├── contenido/           # Textos de cada lección, de la interfaz (ui.ts) y bancos de ejercicios
    ├── data/                # Temario, patrones, catálogo, lenguajes y medidas de los diagramas
    ├── layouts/             # Layout con SEO y Curso (menú lateral + botones)
    ├── lib/                 # Resaltado de código, íconos, motor de ejercicios y progreso
    ├── pages/
    │   ├── poo/ principios/ patrones/ ejemplos/ ejercicios/
    │   ├── antipatrones.astro, progreso.astro, 404.astro
    │   ├── buscar.json.ts   # Índice del buscador
    │   └── robots.txt.ts
    └── styles/
```

## Comandos

| Comando | Acción |
| :-- | :-- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Genera el sitio en `./dist/` |
| `npm run preview` | Previsualiza el build localmente |
| `npm run verificar:codigo` | Compila y ejecuta todos los ejemplos de código (`-- --salida` para ver lo que imprimen) |
| `npm run check:diagrams` | Comprueba que los diagramas no salgan cortados ni hagan saltar la página (requiere el servidor levantado; `BASE_URL` para otro puerto) |
| `npm run generar:diagramas` | Regenera los diagramas con Archify (ver [Diagramas](#diagramas)) |
| `npm run medir:diagramas` | Mide el alto de cada diagrama a distintos anchos (`src/data/alturas-diagramas.json`) |
| `npm run generar:og` | Regenera `public/og.png` con Playwright |
| `npm run descargar:fuentes` | Baja las fuentes y los íconos a `public/fuentes/` (necesario al usar un ícono nuevo) |

## SEO y dominio

La web está publicada en **https://domina-patrones.pages.dev** (Cloudflare Pages, conectado a este repositorio). Ese es el dominio por defecto de `astro.config.mjs`, y con él se generan el sitemap (`sitemap-index.xml`), la línea `Sitemap:` de `robots.txt` y las URLs absolutas de `canonical` y `og:image`.

Para usar otro dominio, defínelo al compilar con la variable `SITE_URL` (en Cloudflare Pages, en *Settings → Variables and Secrets*):

```sh
SITE_URL=https://tu-dominio.com npm run build
```

## Diagramas

Se definen en `scripts/generar-diagramas.mjs` y se generan con la skill [Archify](https://github.com/tt-a1i/archify), que debe estar instalada en `.claude/skills/archify` (no se versiona):

```sh
npm run generar:diagramas                  # todos
npm run generar:diagramas -- solid-srp     # solo algunos
```

El resultado se copia a `public/diagrams/` con el estilo de `scripts/ajuste-diagramas.html`.

Después de regenerar un diagrama hay que ejecutar `npm run medir:diagramas`. Los diagramas se cargan al acercarse a ellos (`src/components/DiagramaArchify.astro`), y su alto se reserva antes con esas medidas para que la página no salte; `npm run check:diagrams` avisa si una medida quedó desactualizada.

## Rendimiento

Lighthouse (móvil): rendimiento 92-99 y 100 en accesibilidad, buenas prácticas y SEO; en escritorio, 100 en todo.

- Las fuentes se sirven desde la propia web (`public/fuentes/`), sin peticiones a Google que bloqueen el primer dibujo. Las que se ven al abrir la página se precargan, y mientras llegan se usan fuentes de reemplazo con medidas ajustadas para que el texto no salte (`src/styles/fuentes.css`).
- La fuente de íconos de Material Symbols solo trae los que usa la web (unos 7 KB en lugar de más de 1 MB). Si el código usa un ícono nuevo, el build se detiene (`src/lib/iconos.ts`) hasta ejecutar `npm run descargar:fuentes`, que vuelve a bajar todas las fuentes.
- El CSS va dentro de cada página (`build.inlineStylesheets`), así no hay hojas de estilos que esperar.
- Los diagramas se cargan al acercarse a ellos y después de que la persona empieza a usar la página (o a los 6 s), para no competir con el texto.
- El gris de los comentarios del tema de código se aclara (`src/lib/codigo.ts`) para cumplir el contraste mínimo.

## Verificación del código

`npm run verificar:codigo [lenguaje ...]` compila, analiza y ejecuta cada ejemplo (`-- --salida` muestra lo que imprime):

| Lenguaje | Herramientas |
| :-- | :-- |
| TypeScript | `tsc --strict` (vía npx) + Node 24 |
| JavaScript | `tsc --checkJs` + Node |
| Python | Pyright (vía npx) + Python 3.12+ |
| Go | `gofmt` + `go vet` + `go run` |
| C# | `dotnet run` de archivos sueltos (.NET 10+), advertencias como errores |
| Java | `javac -Xlint:all -Werror` + `java` (JDK 25+) |
| Rust | `rustfmt` + `clippy-driver -D warnings` |
| PHP | `php -l` + ejecución con `E_ALL` (PHP 8.5+) |

Las rutas de Java, PHP y Rust se pueden ajustar con las variables `JAVA_BIN`, `PHP` y `CARGO_BIN`.
