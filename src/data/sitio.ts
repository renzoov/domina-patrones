// Direcciones del sitio y del repositorio, en un solo lugar.

/** Dominio de la web (astro.config.mjs: SITE_URL o el dominio por defecto) */
export const SITIO = (import.meta.env.SITE ?? 'https://domina-patrones.pages.dev').replace(/\/$/, '');
export const REPO = 'https://github.com/renzoov/domina-patrones';

/** Página para elegir qué tipo de problema reportar (los formularios están en .github/ISSUE_TEMPLATE/) */
export const REPORTAR = `${REPO}/issues/new/choose`;

/**
 * Abre el formulario «Error en una lección o ejercicio» con la página y el título ya completados.
 * GitHub completa los campos del formulario que se pasan por su id (aquí, «pagina»).
 */
export function reportarLeccion(ruta: string, titulo: string): string {
  const q = new URLSearchParams({
    template: '1-error-leccion.yml',
    title: `[Lección] ${titulo}: `,
    pagina: `${SITIO}${ruta}`,
  });
  return `${REPO}/issues/new?${q}`;
}
