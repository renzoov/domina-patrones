# domina.patrones — Patrones de diseño de software

Web educativa en español para aprender diseño de software, desde los fundamentos de la Programación Orientada a Objetos hasta los 23 patrones de diseño GoF, con ejemplos realistas, diagramas y código en 8 lenguajes (C#, Python, Java, Go, TypeScript, JavaScript, Rust y PHP).

Construida con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).

![Página de inicio de domina.patrones: «Escribe código que se pueda cambiar sin miedo», con un ejemplo de código acoplado y desacoplado y la ruta de aprendizaje en 5 pasos](docs/capturas/inicio.png)

## Inicio rápido

```sh
git clone https://github.com/renzoov/domina-patrones.git
cd domina-patrones
npm install
npm run dev        # http://localhost:4321
```

Requiere Node 22 o superior.

## Capturas

### Catálogo de patrones

Los 23 patrones se buscan por el problema que resuelven, se filtran por categoría y muestran el progreso de estudio.

![Catálogo con los 23 patrones, filtros por categoría y barra de progreso](docs/capturas/catalogo.png)

### Página de un patrón

Cada patrón explica un caso real, el problema sin el patrón y cómo lo resuelve. Trae un diagrama de clases interactivo y el mismo caso implementado en 8 lenguajes.

![Página del patrón Strategy: caso real, problema y solución](docs/capturas/patron.png)

| Diagrama de clases interactivo | El mismo caso en tu lenguaje |
| :-: | :-: |
| ![Diagrama de clases del patrón Strategy hecho con Archify](docs/capturas/patron-diagrama.png) | ![Código de Strategy en TypeScript con selector de 8 lenguajes](docs/capturas/patron-lenguajes.png) |

### Principios SOLID

Cada principio explica qué dice, cómo reconocer que no se cumple, y trae un diagrama y el código antes y después de aplicarlo.

![Principio de Responsabilidad Única con su diagrama de clases](docs/capturas/solid.png)

### Patrones que se confunden

![Comparación entre Strategy y State: el caso y la tabla de diferencias](docs/capturas/comparaciones.png)

### Ejercicios y buscador

| Exámenes con corrección inmediata | Buscador global (Ctrl+K) |
| :-: | :-: |
| ![Pregunta de ejercicios respondida, con la explicación y un enlace para repasar](docs/capturas/ejercicios.png) | ![Buscador abierto con resultados para «deshacer»](docs/capturas/buscador.png) |

### En el móvil

<p align="center">
  <img src="docs/capturas/movil-inicio.png" alt="Inicio en un teléfono" width="300">
  &nbsp;&nbsp;
  <img src="docs/capturas/movil-patron.png" alt="Página del patrón Builder en un teléfono" width="300">
</p>

Las capturas se generan con Playwright a partir del build (`npm run build && npm run preview`).

## Contenido

| Página | Ruta | Qué incluye |
| :-- | :-- | :-- |
| Inicio | `/` | Ruta de aprendizaje, resúmenes y catálogo de patrones con filtro |
| Fundamentos de POO | `/fundamentos/poo` | Los 4 pilares y las 4 relaciones entre clases |
| Principios de diseño | `/principios/diseno` | Encapsula lo que varía, interfaces, composición, acoplamiento débil, menor conocimiento |
| Principios SOLID | `/principios/solid` | SRP, OCP, LSP, ISP y DIP con diagrama y código antes y después |
| 23 patrones | `/patrones/[categoria]/[slug]` | Caso real, problema, solución, diagrama, código, cuándo usarlo y el código en 8 lenguajes |
| Patrones que se confunden | `/comparaciones` | Pares de patrones parecidos: tabla de diferencias y el mismo caso resuelto con cada uno |
| Antipatrones | `/antipatrones` | Code smells, por qué duelen y qué principio o patrón los corrige |
| Ejercicios | `/ejercicios` y `/ejercicios/[seccion]` | Exámenes de POO, SOLID y patrones con preguntas al azar y corrección inmediata |
| Código por lenguaje | `/lenguajes/[lenguaje]` | Los 23 patrones de forma idiomática en cada lenguaje |

El buscador global se abre con **Ctrl+K** (o ⌘K) y busca patrones (también por el problema que resuelven), principios, pilares, comparaciones, antipatrones, ejercicios y lenguajes.

## Ejercicios

Los bancos de preguntas están en `src/contenido/ejercicios/`: 80 de POO (10 por pilar o relación), 100 de SOLID (20 por principio) y 230 de patrones (10 por patrón). Cada fila es `[pregunta, correcta, [3 incorrectas], explicación, código opcional]`.

- Por intento salen 10 de POO (todos los temas), 10 de SOLID (2 por principio) y 15 de patrones (5 por categoría). Las cuotas están en `src/contenido/ejercicios/index.ts`.
- El navegador mezcla las alternativas, recuerda las preguntas de los dos últimos intentos para no repetirlas y guarda el mejor resultado (`localStorage`).
- Cada página de patrón muestra dos preguntas al azar de su banco ("Pon a prueba lo que leíste").
- Al compilar se comprueba que no haya ids repetidos, alternativas duplicadas ni temas sin preguntas.
- Para que la respuesta correcta no se delate por su largo, conviene que no sea siempre la alternativa más larga.

## Progreso

Las páginas de POO, diseño, SOLID y cada patrón tienen un botón "Marcar como estudiado". El progreso se guarda en el navegador (`src/lib/progreso.ts`) y se ve en el catálogo (contador, barra y tarjetas marcadas) y en la ruta de aprendizaje.

## Estructura

```text
├── docs/capturas/           # Capturas de este README
├── public/
│   ├── diagrams/            # Diagramas HTML de Archify
│   └── og.png               # Imagen para compartir (npm run generar:og)
├── scripts/
│   ├── ajuste-diagramas.html     # Estilo que se aplica a los diagramas generados
│   ├── check-diagrams.mjs        # Los diagramas no salen cortados
│   ├── generar-diagramas.mjs     # Define y genera los 30 diagramas
│   ├── generar-og.mjs            # Genera public/og.png
│   ├── medir-diagramas.mjs       # Mide el alto de cada diagrama
│   └── verificar-codigo.mjs      # Compila y ejecuta los ejemplos
└── src/
    ├── codigo/<lenguaje>/   # Los 23 ejemplos por lenguaje
    ├── components/          # Navbar, Footer, Buscador, BloqueCodigo, Logo, EjerciciosPatron, MarcarEstudiado
    │   └── inicio/          # Secciones de la página de inicio
    ├── contenido/           # Textos de cada página, de la interfaz (ui.ts) y bancos de ejercicios
    ├── data/                # Patrones, catálogo, lenguajes y medidas de los diagramas
    ├── layouts/             # Layout con SEO (canonical, Open Graph)
    ├── lib/                 # Resaltado de código, íconos, motor de ejercicios y progreso
    ├── pages/
    │   ├── buscar.json.ts   # Índice del buscador
    │   ├── 404.astro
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

## SEO y dominio

La web está publicada en **https://domina-patrones.pages.dev** (Cloudflare Pages, conectado a este repositorio). Ese es el dominio por defecto de `astro.config.mjs`, y con él se generan el sitemap (`sitemap-index.xml`), la línea `Sitemap:` de `robots.txt` y las URLs absolutas de `canonical` y `og:image`.

Para usar otro dominio, defínelo al compilar con la variable `SITE_URL` (en Cloudflare Pages, en *Settings → Variables and Secrets*):

```sh
SITE_URL=https://tu-dominio.com npm run build
```

## Diagramas

Se definen en `scripts/generar-diagramas.mjs` y se generan con la skill [Archify](https://github.com/tt-a1i/archify), que debe estar instalada en `.claude/skills/archify` (no se versiona):

```sh
npm run generar:diagramas                  # los 30
npm run generar:diagramas -- solid-srp     # solo algunos
```

El resultado se copia a `public/diagrams/` con el estilo de `scripts/ajuste-diagramas.html`.

Después de regenerar un diagrama hay que ejecutar `npm run medir:diagramas`. Los diagramas se cargan al acercarse a ellos (`src/components/DiagramaArchify.astro`), y su alto se reserva antes con esas medidas para que la página no salte; `npm run check:diagrams` avisa si una medida quedó desactualizada.

## Rendimiento

- Los íconos de Material Symbols se piden a Google Fonts solo con los nombres que usa la web (`src/lib/iconos.ts` los extrae del código al compilar), unos 12 KB en lugar de más de 1 MB.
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
