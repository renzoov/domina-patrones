# Plan del rediseño de domina.patrones

Rama: `rediseño`. La web publicada (`main`) no cambia hasta que se fusione esta rama.

## Objetivo

Pasar la web al formato de domina.js, domina.html y domina.git:

- **Cuatro botones arriba**, uno por tema: **POO · Principios · 23 patrones · Ejemplos**.
- **Menú lateral izquierdo** con las secciones numeradas del botón activo. Cada sección se despliega y muestra sus lecciones, el avance (por ejemplo, 2/7) y una ✓ en las ya estudiadas. Al final, el grupo **Para el camino**.
- **Una página por concepto**, con su **cuadro de ejercicios**: fijo a la derecha en pantallas de 1440 px o más, debajo de la lección en las demás.
- **Diagramas de Archify a todo el ancho** de la lección, en su propia franja, con un botón **Ver en grande**.

Referencia visual: la maqueta de la lección Proxy que se aprobó el 2026-12-11.

## Estructura

| Botón | Secciones | Lecciones |
| :-- | :-- | :-- |
| **POO** | 1. Los 4 pilares | Abstracción, Encapsulamiento, Herencia, Polimorfismo |
| | 2. Relaciones entre clases | Dependencia, Asociación, Agregación, Composición |
| **Principios** | 1. Principios de diseño | Encapsula lo que varía, Programa contra interfaces, Composición sobre herencia, Acoplamiento débil, Ley de Demeter |
| | 2. SOLID | SRP, OCP, LSP, ISP, DIP |
| **23 patrones** | 1. Creacionales | 5 patrones |
| | 2. Estructurales | 7 patrones |
| | 3. De comportamiento | 11 patrones |
| | 4. Patrones que se confunden | 6 comparaciones |
| **Ejemplos** | Selector de lenguaje que se recuerda (8 lenguajes) | Los 23 patrones, por categoría, con el código en el lenguaje elegido |
| **Para el camino** | Antipatrones · Examen final de cada botón · Mi progreso | |

Las lecciones de patrones muestran el código en TypeScript y enlazan a Ejemplos para verlo en los otros 7 lenguajes.

## Rutas

Se conservan las que ya existen. Las que cambian se redirigen con `public/_redirects` (Cloudflare Pages).

| Contenido | Ruta nueva | Ruta actual |
| :-- | :-- | :-- |
| Portada de cada botón | `/poo`, `/principios`, `/patrones`, `/ejemplos` | — |
| Lección de patrón | `/patrones/<categoría>/<patrón>` (igual) | igual |
| Comparación | `/patrones/confusiones/<id>` | `/comparaciones#<id>` |
| Lección de POO | `/poo/<sección>/<tema>` | `/fundamentos/poo#<tema>` |
| Principio de diseño | `/principios/diseno/<id>` | `/principios/diseno#<id>` |
| Principio SOLID | `/principios/solid/<id>` | `/principios/solid#<id>` |
| Ejemplo | `/ejemplos/<categoría>/<patrón>` | `/lenguajes/<lenguaje>#<patrón>` |

## Fases

Cada fase termina con la web compilando y con un commit en la rama. A partir de la Fase 1 se revisa en local con `astro dev`.

| Fase | Qué incluye | Estado |
| :-- | :-- | :-- |
| **0. Base** | Temario (`src/data/temario.ts`); layout del curso con menú lateral, botones y menú móvil; cuadro de ejercicios; diagrama con "Ver en grande" | Hecha |
| **1. 23 patrones** | Portada `/patrones`, las 23 lecciones y las 6 de "Patrones que se confunden" con el nuevo formato | Hecha (falta tu revisión) |
| **2. POO** | Portada `/poo` y las 8 lecciones (4 pilares y 4 relaciones), cada una con su propio diagrama | Hecha |
| **3. Principios** | Portada `/principios`, 5 lecciones de diseño y 5 de SOLID (componente `LeccionPrincipio`), cada una con su diagrama; 50 ejercicios nuevos de principios de diseño (aún fuera de los exámenes finales) | Hecha (falta tu revisión) |
| **4. Ejemplos** | Portada `/ejemplos` con preferencia de lenguaje y las 23 páginas `/ejemplos/<categoría>/<patrón>` con selector (se recuerda en el navegador y acepta `?lenguaje=`); las lecciones de patrones enlazan ahí | Hecha (falta tu revisión) |
| **5. Para el camino y portada** | Portada `/` nueva, portadas `/principios` y `/ejemplos`, fondo de objetos (`FondoObjetos`); Antipatrones, Exámenes finales (con un 4.º examen de principios de diseño) y la página nueva `/progreso` en el layout del curso; buscador apuntando a las rutas nuevas; 404 nueva | Hecha (falta tu revisión) |
| **6. Contenido nuevo** | 30 ejercicios de "Patrones que se confunden" (5 por comparación, en el cuadro de cada lección; fuera de los exámenes); sección POO "Antes de empezar" con las lecciones `/poo/bases/clases-objetos` y `/poo/bases/diagramas-uml`, cada una con diagrama y 10 ejercicios (incluidos en el examen de POO) | Hecha (falta tu revisión) |
| **7. Cierre** | Hecho: `public/_redirects` (las #anclas viejas abren su lección), páginas y componentes viejos borrados, sitemap sin `/progreso`, revisión en móvil sin desbordes, Lighthouse (fuentes propias, CSS en la página y diagramas diferidos: móvil 92-99 en rendimiento, escritorio 100; accesibilidad, buenas prácticas y SEO 100), revisión en laptops de 1280 a 1536 px, README y capturas nuevas, `check:diagrams` sobre las lecciones nuevas. Falta: fusionar en `main` | En curso |

## Pendientes fuera del rediseño

- Añadir temas (topics) al repositorio de GitHub.
- Mejorar la nota de la página de POO en móvil (~75 en Lighthouse).
