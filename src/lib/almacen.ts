// Lectura de localStorage que conserva lo guardado cuando la web se llamaba "Arquetipo":
// si la clave nueva (domina-patrones-…) no existe y sí la antigua (arquetipo-…), la mueve a la nueva.
// Puede lanzar si el navegador no permite almacenamiento: quien la llama ya lo captura.
const PREFIJO = 'domina-patrones-';
const PREFIJO_ANTIGUO = 'arquetipo-';

export function leerClave(clave: string): string | null {
  const texto = localStorage.getItem(clave);
  if (texto !== null || !clave.startsWith(PREFIJO)) return texto;
  const antigua = PREFIJO_ANTIGUO + clave.slice(PREFIJO.length);
  const textoAntiguo = localStorage.getItem(antigua);
  if (textoAntiguo !== null) {
    localStorage.setItem(clave, textoAntiguo);
    localStorage.removeItem(antigua);
  }
  return textoAntiguo;
}
