// Genera public/og.png (1200×630), la imagen que se ve al compartir un enlace de la web.
// Uso: npm run generar:og   (requiere Playwright con Chromium instalado)
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

// El logo se toma de public/favicon.svg, el mismo dibujo que usa la web.
const logo = readFileSync(join(raiz, 'public/favicon.svg'), 'utf8').replace(' width="40" height="40"', ' width="148" height="148"');

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=JetBrains+Mono:wght@500&family=Space+Grotesk:wght@700&family=Bricolage+Grotesque:opsz,wght@12..96,800&display=block" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: radial-gradient(circle at 85% 15%, #00f0ff1f, transparent 45%), radial-gradient(circle at 10% 95%, #00fe6614, transparent 40%), #11131a;
         color: #dbfcff; font-family: Geist, sans-serif; padding: 72px 80px; display: flex; flex-direction: column; justify-content: space-between; }
  .marca { display: flex; align-items: center; gap: 32px; }
  h1 { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-variation-settings: 'opsz' 96; font-size: 88px; letter-spacing: -3px; }
  h1 .punto { color: #00fe66; } h1 .ext { color: #00f0ff; }
  .sub { font-family: 'JetBrains Mono', monospace; font-size: 24px; color: #b9cacb; margin-top: 6px; }
  h2 { font-family: 'Space Grotesk', sans-serif; font-size: 50px; line-height: 1.12; max-width: 980px; }
  .chips { display: flex; gap: 14px; flex-wrap: wrap; }
  .chip { font-family: 'JetBrains Mono', monospace; font-size: 22px; padding: 10px 20px; border-radius: 999px; border: 2px solid; }
</style></head><body>
  <div class="marca">${logo}<div><h1>domina<span class="punto">.</span><span class="ext">patrones</span></h1><p class="sub">diseño de software paso a paso</p></div></div>
  <h2>POO, principios de diseño, SOLID y los 23 patrones, con casos reales y código en 8 lenguajes.</h2>
  <div class="chips">
    <span class="chip" style="color:#00fe66;border-color:#00fe6655">POO</span>
    <span class="chip" style="color:#00f0ff;border-color:#00f0ff55">SOLID</span>
    <span class="chip" style="color:#ecb2ff;border-color:#ecb2ff55">23 patrones</span>
    <span class="chip" style="color:#fcd34d;border-color:#fcd34d55">TS · C# · Java · JS · Python · Go · Rust · PHP</span>
  </div>
</body></html>`;

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
await pagina.setContent(html, { waitUntil: 'networkidle' });
await pagina.evaluate(() => document.fonts.ready);
await pagina.screenshot({ path: join(raiz, 'public', 'og.png') });
await navegador.close();
console.log('public/og.png generado');
