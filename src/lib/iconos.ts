// Comprueba al compilar que public/fuentes/iconos.woff2 tenga todos los íconos de Material Symbols que usa
// la web. La fuente solo trae esos íconos (unos 7 KB en lugar de más de 1 MB); si se usa uno nuevo, hay que
// regenerarla con `npm run descargar:fuentes`, y el build se detiene hasta hacerlo.
import INCLUIDOS from '../data/iconos-fuente.json';

const fuentes = import.meta.glob(['/src/**/*.astro', '/src/**/*.ts', '!/src/codigo/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const PATRONES = [
  /material-symbols-outlined[^>]*>([a-z_]+)</g, // <span class="material-symbols-outlined …">nombre</span>
  /\b(?:icono|icon|i): '([a-z_]+)'/g, // datos: { icono: 'nombre' }
];

const nombres = new Set<string>();
for (const texto of Object.values(fuentes)) {
  for (const patron of PATRONES) for (const [, nombre] of texto.matchAll(patron)) nombres.add(nombre);
}

const incluidos = new Set<string>(INCLUIDOS);
const faltan = [...nombres].filter((n) => !incluidos.has(n));
if (faltan.length) {
  throw new Error(`La fuente de íconos no incluye: ${faltan.join(', ')}. Ejecuta npm run descargar:fuentes`);
}
