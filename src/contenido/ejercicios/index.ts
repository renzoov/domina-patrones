// Secciones de /ejercicios: banco de preguntas, temas y cuántas preguntas salen por intento.
// En cada intento el navegador reparte las preguntas entre los temas según las "cuotas"
// (para que salgan todos los temas) y prioriza las que no salieron en los últimos intentos.
import type { Pregunta } from './tipos.ts';
import { PREGUNTAS_POO } from './poo.ts';
import { PREGUNTAS_SOLID } from './solid.ts';
import { PREGUNTAS_CREACIONALES } from './creacionales.ts';
import { PREGUNTAS_ESTRUCTURALES } from './estructurales.ts';
import { PREGUNTAS_COMPORTAMIENTO } from './comportamiento.ts';
import { PREGUNTAS_DISENO } from './diseno.ts';
import { PREGUNTAS_CONFUSIONES } from './confusiones.ts';
import { COMPARACIONES } from '../comparaciones.ts';
import { BASES, PILARES, RELACIONES } from '../poo.ts';
import { PRINCIPIOS_SOLID } from '../solid.ts';
import { PRINCIPIOS_DISENO } from '../diseno.ts';
import { CATEGORIAS, PATRONES, nombrePatron, rutaPatron } from '../../data/catalogo.ts';

export type { Pregunta };

interface Tema {
  id: string;
  nombre: string;
  href: string;
}

export interface Seccion {
  id: 'poo' | 'diseno' | 'solid' | 'patrones';
  titulo: string;
  descripcion: string;
  icono: string;
  /** Color de la sección (CSS) y botón del curso al que pertenece (su menú lateral). */
  tono: string;
  boton: 'poo' | 'principios' | 'patrones';
  porIntento: number;
  temas: Tema[];
  /** Cuántas preguntas salen de cada grupo de temas en un intento. */
  cuotas: { temas: string[]; cantidad: number }[];
  preguntas: Pregunta[];
}

const temasPoo: Tema[] = [
  ...BASES.map((b) => ({ id: b.id, nombre: b.nombre, href: `/poo/bases/${b.id}` })),
  ...PILARES.map((p) => ({ id: p.id, nombre: p.nombre, href: `/poo/pilares/${p.id}` })),
  ...RELACIONES.map((r) => ({ id: r.id, nombre: r.nombre, href: `/poo/relaciones/${r.id}` })),
];
const temasDiseno: Tema[] = PRINCIPIOS_DISENO.map((p) => ({ id: p.id, nombre: p.nombre, href: `/principios/diseno/${p.id}` }));
const temasSolid: Tema[] = PRINCIPIOS_SOLID.map((p) => ({ id: p.id, nombre: `${p.letra} · ${p.nombre}`, href: `/principios/solid/${p.id}` }));
const temasPatrones: Tema[] = PATRONES.map((p) => ({ id: p.slug, nombre: nombrePatron(p.slug), href: rutaPatron(p.slug) }));

export const SECCIONES: Seccion[] = [
  {
    id: 'poo',
    titulo: 'Fundamentos de POO',
    descripcion: 'Clases, objetos y diagramas, los 4 pilares y las 4 relaciones entre clases: reconocerlos en código y en casos reales.',
    icono: 'account_tree',
    tono: '#00fe66',
    boton: 'poo',
    porIntento: 10,
    temas: temasPoo,
    cuotas: [{ temas: temasPoo.map((t) => t.id), cantidad: 10 }],
    preguntas: PREGUNTAS_POO,
  },
  {
    id: 'diseno',
    titulo: 'Principios de diseño',
    descripcion: 'Encapsular lo que cambia, programar contra interfaces, composición, bajo acoplamiento y Demeter: dos preguntas de cada uno.',
    icono: 'architecture',
    tono: '#fcd34d',
    boton: 'principios',
    porIntento: 10,
    temas: temasDiseno,
    cuotas: [{ temas: temasDiseno.map((t) => t.id), cantidad: 10 }],
    preguntas: PREGUNTAS_DISENO,
  },
  {
    id: 'solid',
    titulo: 'Principios SOLID',
    descripcion: 'Qué principio se incumple, cómo se nota y cómo se corrige. Dos preguntas de cada principio.',
    icono: 'memory',
    tono: '#00f0ff',
    boton: 'principios',
    porIntento: 10,
    temas: temasSolid,
    cuotas: [{ temas: temasSolid.map((t) => t.id), cantidad: 10 }],
    preguntas: PREGUNTAS_SOLID,
  },
  {
    id: 'patrones',
    titulo: 'Patrones de diseño',
    descripcion: '¿Qué patrón usarías? Casos reales, código y diferencias entre patrones parecidos. Cinco de cada categoría.',
    icono: 'category',
    tono: '#ecb2ff',
    boton: 'patrones',
    porIntento: 15,
    temas: temasPatrones,
    cuotas: CATEGORIAS.map((c) => ({ temas: PATRONES.filter((p) => p.category === c.id).map((p) => p.slug), cantidad: 5 })),
    preguntas: [...PREGUNTAS_CREACIONALES, ...PREGUNTAS_ESTRUCTURALES, ...PREGUNTAS_COMPORTAMIENTO],
  },
];

/** Preguntas de un patrón (para el bloque de ejercicios de su página). */
export const preguntasDePatron = (slug: string) => preguntasDe('patrones', slug);

/** Preguntas de un tema de una sección (para el cuadro de ejercicios de su lección). */
export function preguntasDe(seccion: Seccion['id'] | 'confusiones', tema: string) {
  // Las comparaciones tienen su banco solo para sus lecciones: no forman parte de los exámenes finales
  const fuente = seccion === 'confusiones' ? PREGUNTAS_CONFUSIONES : SECCIONES.find((s) => s.id === seccion)!.preguntas;
  const preguntas = fuente.filter((p) => p.tema === tema);
  if (!preguntas.length) throw new Error(`No hay preguntas de ${seccion} sobre ${tema}`);
  return preguntas;
}

// Comprobaciones al compilar: un banco mal escrito detiene el build en lugar de llegar a la web
for (const s of SECCIONES) {
  const ids = new Set<string>();
  const temas = new Set(s.temas.map((t) => t.id));
  for (const p of s.preguntas) {
    if (ids.has(p.id)) throw new Error(`Pregunta repetida: ${s.id}/${p.id}`);
    ids.add(p.id);
    if (!temas.has(p.tema)) throw new Error(`Tema desconocido en ${s.id}: ${p.tema}`);
    const opciones = [p.correcta, ...p.incorrectas];
    if (new Set(opciones).size !== 4) throw new Error(`Alternativas repetidas en ${s.id}/${p.id}`);
  }
  for (const t of temas) {
    if (!s.preguntas.some((p) => p.tema === t)) throw new Error(`Tema sin preguntas en ${s.id}: ${t}`);
  }
  const total = s.cuotas.reduce((n, c) => n + c.cantidad, 0);
  if (total !== s.porIntento) throw new Error(`Las cuotas de ${s.id} no suman ${s.porIntento}`);
}

{
  const ids = new Set<string>();
  const temas = new Set(COMPARACIONES.map((c) => c.id));
  for (const p of PREGUNTAS_CONFUSIONES) {
    if (ids.has(p.id)) throw new Error(`Pregunta repetida: confusiones/${p.id}`);
    ids.add(p.id);
    if (!temas.has(p.tema)) throw new Error(`Comparación desconocida: ${p.tema}`);
    if (new Set([p.correcta, ...p.incorrectas]).size !== 4) throw new Error(`Alternativas repetidas en confusiones/${p.id}`);
  }
  for (const t of temas) if (!PREGUNTAS_CONFUSIONES.some((p) => p.tema === t)) throw new Error(`Comparación sin preguntas: ${t}`);
}
