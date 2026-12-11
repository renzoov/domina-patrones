// Textos de la interfaz que se repiten en varias páginas (menú, pie, buscador, bloques de código…).
// El contenido propio de cada página vive en los demás módulos de src/contenido.

export const ui = {
  // Marca y navegación
  inicio: 'Inicio',
  ruta: 'Ruta',


  // Buscador
  buscar: 'Buscar',
  buscarPlaceholder: 'Busca un patrón, principio o problema…',
  buscarSinResultados: 'Sin resultados para',
  buscarAyuda: 'Escribe para buscar en toda la guía',
  buscarNavegar: 'para moverte',
  buscarAbrir: 'para abrir',
  buscarCerrar: 'para cerrar',
  tipoPatron: 'Patrón',
  tipoPrincipio: 'Principio',
  tipoPilar: 'POO',
  tipoComparacion: 'Comparación',
  tipoAntipatron: 'Antipatrón',
  tipoLenguaje: 'Lenguaje',
  tipoEjercicios: 'Ejercicios',
  tipoPagina: 'Página',

  // Pie de página

  // Bloques "antes / después"
  antesIncumple: 'Antes: lo incumple',
  despuesCumple: 'Después: lo cumple',
  diagramaDe: 'Diagrama de clases: {x}',

  // Página de un patrón
  uso: 'Uso',
  complejidad: 'Complejidad',
  casoReal: 'El caso real',
  problemaSinPatron: 'El problema sin el patrón',
  comoLoResuelve: 'Cómo lo resuelve el patrón',
  codigoAntesDespues: 'El código, antes y después',
  sinPatron: 'Sin el patrón',
  conPatron: 'Con el patrón',
  matiz: 'Matiz importante',
  cuandoUsarlo: 'Cuándo usarlo',
  cuandoNoUsarlo: 'Cuándo no usarlo',
  principiosEnJuego: 'Principios en juego',
  relacionados: 'Patrones relacionados',
  seConfundeCon: 'Se suele confundir con',
  verLos23En: 'Ver los 23 patrones en {x} →',

  // Página de un lenguaje

  // Bloque de código
  loIdiomatico: 'LO IDIOMÁTICO EN {x}:',
  lineas: '{n} líneas',
  copiar: 'Copiar',
  copiado: 'Copiado',
  noSeCopio: 'No se pudo copiar',
  verCompleto: 'Ver completo ({n} líneas)',

  // Página 404
  noEncontradaTitulo: 'Página no encontrada',
  noEncontradaTexto: 'Esta página no existe o cambió de lugar. Prueba con el buscador o vuelve al inicio.',
  volverInicio: 'Volver al inicio',
};

/** Reemplaza {marcadores} en un texto: formato('Paso {n}', { n: '02' }) → 'Paso 02'. */
export function formato(texto: string, valores: Record<string, string | number>): string {
  return texto.replace(/\{(\w+)\}/g, (_, clave) => String(valores[clave] ?? `{${clave}}`));
}
