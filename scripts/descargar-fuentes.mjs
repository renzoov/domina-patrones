// Descarga las fuentes de Google Fonts y las deja en public/fuentes/ para servirlas desde la propia web
// (sin peticiones a otro dominio que bloqueen el primer dibujo de la página).
//   npm run descargar:fuentes
// Genera:
//   public/fuentes/*.woff2           los archivos de cada fuente (solo los subconjuntos latin)
//   src/styles/fuentes.css           las @font-face, más fuentes de reemplazo con medidas ajustadas
//   src/data/iconos-fuente.json      los íconos de Material Symbols que incluye public/fuentes/iconos.woff2
// Hay que volver a ejecutarlo al usar un ícono nuevo: el build avisa si falta alguno (src/lib/iconos.ts).
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const destino = join(raiz, 'public', 'fuentes');
// Con este navegador Google Fonts entrega woff2
const AGENTE = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

const FAMILIAS = [
  { url: 'https://fonts.googleapis.com/css2?family=Geist:wght@300..700&display=swap', prefijo: 'geist' },
  { url: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400..700&display=swap', prefijo: 'jetbrains-mono' },
  { url: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500..700&display=swap', prefijo: 'space-grotesk' },
  { url: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&text=domina.patrones&display=swap', prefijo: 'bricolage-marca' },
];

/** Los íconos que usa el código fuente (mismas reglas que src/lib/iconos.ts). */
function iconosUsados() {
  const nombres = new Set();
  const recorrer = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const ruta = join(dir, e.name);
      if (e.isDirectory()) { if (e.name !== 'codigo') recorrer(ruta); continue; }
      if (!/\.(astro|ts)$/.test(e.name)) continue;
      const texto = readFileSync(ruta, 'utf8');
      for (const [, n] of texto.matchAll(/material-symbols-outlined[^>]*>([a-z_]+)</g)) nombres.add(n);
      for (const [, n] of texto.matchAll(/\b(?:icono|icon|i): '([a-z_]+)'/g)) nombres.add(n);
    }
  };
  recorrer(join(raiz, 'src'));
  return [...nombres].sort();
}

async function css(url) {
  const r = await fetch(url, { headers: { 'User-Agent': AGENTE } });
  if (!r.ok) throw new Error(`${r.status} al pedir ${url}`);
  return r.text();
}

/** Baja los woff2 de una hoja de Google Fonts y devuelve las @font-face con rutas locales. */
async function bajar(hoja, prefijo, { soloLatin }) {
  const bloques = [...hoja.matchAll(/(\/\* ([a-z-]+) \*\/\s*)?@font-face\s*{[^}]*}/g)];
  const salida = [];
  const usados = new Set();
  for (const [bloque, , subconjunto] of bloques) {
    if (soloLatin && subconjunto && subconjunto !== 'latin' && subconjunto !== 'latin-ext') continue;
    const url = bloque.match(/url\((https:[^)]+)\)/)[1];
    let nombre = `${prefijo}${subconjunto ? `-${subconjunto}` : ''}`;
    for (let i = 2; usados.has(nombre); i++) nombre = `${prefijo}-${subconjunto}-${i}`;
    usados.add(nombre);
    nombre += '.woff2';
    const datos = Buffer.from(await (await fetch(url)).arrayBuffer());
    writeFileSync(join(destino, nombre), datos);
    salida.push(bloque.replace(/\/\* [a-z-]+ \*\/\s*/, subconjunto ? `/* ${subconjunto} */\n` : '').replace(url, `/fuentes/${nombre}`));
    console.log(`✓ ${nombre} (${(datos.length / 1024).toFixed(1)} KB)`);
  }
  return salida;
}

rmSync(destino, { recursive: true, force: true });
mkdirSync(destino, { recursive: true });

const caras = [];
for (const f of FAMILIAS) caras.push(...(await bajar(await css(f.url), f.prefijo, { soloLatin: true })));

const iconos = iconosUsados();
const urlIconos = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=${iconos.join(',')}&display=block`;
caras.push(...(await bajar(await css(urlIconos), 'iconos', { soloLatin: false })));

// Fuentes de reemplazo con medidas parecidas: mientras carga la fuente real, el texto ocupa casi lo mismo
// y la página no salta al cambiar (CLS). Valores calculados para Arial y Courier New.
const reemplazos = `
/* Reemplazos con medidas ajustadas (evitan que el texto salte al cargar la fuente real) */
@font-face { font-family: 'Geist Reemplazo'; src: local('Arial'); size-adjust: 104%; ascent-override: 92%; descent-override: 22%; line-gap-override: 0%; }
@font-face { font-family: 'Space Grotesk Reemplazo'; src: local('Arial'); size-adjust: 104%; ascent-override: 94%; descent-override: 28%; line-gap-override: 0%; }
@font-face { font-family: 'JetBrains Mono Reemplazo'; src: local('Courier New'); size-adjust: 100%; ascent-override: 102%; descent-override: 30%; line-gap-override: 0%; }
`;

writeFileSync(
  join(raiz, 'src', 'styles', 'fuentes.css'),
  `/* Generado por scripts/descargar-fuentes.mjs: no editar a mano. */\n\n${caras.join('\n\n')}\n${reemplazos}\n.material-symbols-outlined {\n  font-family: 'Material Symbols Outlined';\n  font-weight: normal;\n  font-style: normal;\n  font-size: 24px;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  -webkit-font-feature-settings: 'liga';\n  -webkit-font-smoothing: antialiased;\n}\n`,
);
writeFileSync(join(raiz, 'src', 'data', 'iconos-fuente.json'), `${JSON.stringify(iconos, null, 2)}\n`);
console.log(`\n${caras.length} archivos de fuentes · ${iconos.length} íconos → src/styles/fuentes.css`);
