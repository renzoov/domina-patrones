// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Dominio de la web: con él se generan el sitemap y las URLs absolutas (canonical, og:image).
// Por defecto es el de Cloudflare Pages; para otro dominio, compila con SITE_URL=https://midominio.com.
const site = process.env.SITE_URL || 'https://domina-patrones.pages.dev';

// https://astro.build/config
export default defineConfig({
  site,
  integrations: site ? [sitemap({ filter: (pagina) => !pagina.includes('/404') && !pagina.includes('/progreso') })] : [],
  // El CSS va dentro de cada página: es poco (unos 10 KB) y así no bloquea el primer dibujo con otra petición
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
