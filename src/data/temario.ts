// Temario del curso: los cuatro botones de arriba, sus secciones numeradas (el menú lateral)
// y las lecciones de cada sección. Ver docs/plan-rediseno.md.
//
// Mientras dura el rediseño, las lecciones de los botones que aún no se pasaron al nuevo formato
// apuntan a las páginas actuales (`migrado: false`).
import { BASES, PILARES, RELACIONES } from '../contenido/poo';
import { PRINCIPIOS_DISENO } from '../contenido/diseno';
import { PRINCIPIOS_SOLID } from '../contenido/solid';
import { COMPARACIONES } from '../contenido/comparaciones';
import { CATEGORIAS, PATRONES, nombrePatron, rutaPatron } from './catalogo';

export type IdBoton = 'poo' | 'principios' | 'patrones' | 'ejemplos';

export interface Leccion {
  titulo: string;
  href: string;
  /** Id con que se guarda en "Marcar como estudiado" (src/lib/progreso.ts). */
  progreso: string;
}

export interface Seccion {
  n: number;
  slug: string;
  titulo: string;
  /** Color del número de la sección en el menú. */
  color: string;
  lecciones: Leccion[];
}

export interface Boton {
  id: IdBoton;
  titulo: string;
  color: string;
  /** Portada del botón (o la página actual, si aún no se migró). */
  href: string;
  migrado: boolean;
  secciones: Seccion[];
}

export interface EnlaceApoyo {
  titulo: string;
  href: string;
  /** Icono de Material Symbols, color y una frase corta (para el inicio). */
  icono: string;
  color: string;
  texto: string;
}

// Colores de la web (src/styles/global.css)
export const COLOR = {
  cian: '#00f0ff',
  verde: '#00fe66',
  lila: '#ecb2ff',
  ambar: '#fcd34d',
};

const COLOR_CATEGORIA = { creacionales: COLOR.cian, estructurales: COLOR.lila, comportamiento: COLOR.verde };
const TITULO_CATEGORIA = { creacionales: 'Creacionales', estructurales: 'Estructurales', comportamiento: 'De comportamiento' };

export const rutaComparacion = (id: string) => `/patrones/confusiones/${id}`;
/** Página de Ejemplos de un patrón (el código en los 8 lenguajes). */
export const rutaEjemplo = (slug: string) => `/ejemplos/${PATRONES.find((p) => p.slug === slug)!.category}/${slug}`;
export const tituloComparacion = (patrones: string[]) => patrones.map(nombrePatron).join(' vs ');

export const BOTONES: Boton[] = [
  {
    id: 'poo', titulo: 'POO', color: COLOR.verde, href: '/poo', migrado: true,
    secciones: [
      { n: 1, slug: 'bases', titulo: 'Antes de empezar', color: COLOR.ambar,
        lecciones: BASES.map((b) => ({ titulo: b.nombre, href: `/poo/bases/${b.id}`, progreso: `poo:${b.id}` })) },
      { n: 2, slug: 'pilares', titulo: 'Los 4 pilares', color: COLOR.verde,
        lecciones: PILARES.map((p) => ({ titulo: p.nombre, href: `/poo/pilares/${p.id}`, progreso: `poo:${p.id}` })) },
      { n: 3, slug: 'relaciones', titulo: 'Relaciones entre clases', color: COLOR.cian,
        lecciones: RELACIONES.map((r) => ({ titulo: r.nombre, href: `/poo/relaciones/${r.id}`, progreso: `poo:${r.id}` })) },
    ],
  },
  {
    id: 'principios', titulo: 'Principios', color: COLOR.cian, href: '/principios', migrado: true,
    secciones: [
      { n: 1, slug: 'diseno', titulo: 'Principios de diseño', color: COLOR.verde,
        lecciones: PRINCIPIOS_DISENO.map((p) => ({ titulo: p.nombre, href: `/principios/diseno/${p.id}`, progreso: `diseno:${p.id}` })) },
      { n: 2, slug: 'solid', titulo: 'SOLID', color: COLOR.cian,
        lecciones: PRINCIPIOS_SOLID.map((p) => ({ titulo: `${p.letra} · ${p.nombre}`, href: `/principios/solid/${p.id}`, progreso: `solid:${p.id}` })) },
    ],
  },
  {
    id: 'patrones', titulo: '23 patrones', color: COLOR.lila, href: '/patrones', migrado: true,
    secciones: [
      ...CATEGORIAS.map((c, i) => ({
        n: i + 1, slug: c.id, titulo: TITULO_CATEGORIA[c.id], color: COLOR_CATEGORIA[c.id],
        lecciones: PATRONES.filter((p) => p.category === c.id).map((p) => ({ titulo: p.name, href: rutaPatron(p.slug), progreso: `patron:${p.slug}` })),
      })),
      { n: 4, slug: 'confusiones', titulo: 'Patrones que se confunden', color: COLOR.ambar,
        lecciones: COMPARACIONES.map((c) => ({ titulo: tituloComparacion(c.patrones), href: rutaComparacion(c.id), progreso: `comparacion:${c.id}` })) },
    ],
  },
  {
    id: 'ejemplos', titulo: 'Ejemplos', color: COLOR.ambar, href: '/ejemplos', migrado: true,
    secciones: CATEGORIAS.map((c, i) => ({
      n: i + 1, slug: c.id, titulo: TITULO_CATEGORIA[c.id], color: COLOR_CATEGORIA[c.id],
      lecciones: PATRONES.filter((p) => p.category === c.id).map((p) => ({ titulo: p.name, href: rutaEjemplo(p.slug), progreso: `ejemplo:${p.slug}` })),
    })),
  },
];

export const PARA_EL_CAMINO: EnlaceApoyo[] = [
  { titulo: 'Antipatrones', href: '/antipatrones', icono: 'report', color: COLOR.ambar,
    texto: 'Los errores de diseño más comunes, cómo reconocerlos y cómo corregirlos.' },
  { titulo: 'Exámenes finales', href: '/ejercicios', icono: 'quiz', color: COLOR.cian,
    texto: 'Cuatro exámenes con preguntas al azar para comprobar lo que aprendiste.' },
  { titulo: 'Mi progreso', href: '/progreso', icono: 'insights', color: COLOR.verde,
    texto: 'Cuánto llevas de cada tema y tus mejores resultados.' },
];

export const boton = (id: IdBoton) => BOTONES.find((b) => b.id === id)!;

/** Sección de un botón que contiene la lección con ese href. */
export function ubicar(id: IdBoton, href: string) {
  const b = boton(id);
  for (const s of b.secciones) {
    const i = s.lecciones.findIndex((l) => l.href === href);
    if (i >= 0) return { seccion: s, indice: i };
  }
  throw new Error(`La lección ${href} no está en el temario de ${id}`);
}

/** Lección anterior y siguiente dentro del botón, en el orden del menú. */
export function vecinas(id: IdBoton, href: string) {
  const todas = boton(id).secciones.flatMap((s) => s.lecciones.map((l) => ({ ...l, seccion: s })));
  const i = todas.findIndex((l) => l.href === href);
  return { anterior: todas[i - 1], actual: todas[i], siguiente: todas[i + 1] };
}
