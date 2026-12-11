// Contenido de la página "Fundamentos de POO": los 4 pilares y las 4 relaciones entre clases.

export interface Pilar {
  id: string;
  nombre: string;
  lema: string;
  /** Frase de la tarjeta de la lección en la portada /poo. */
  resumen: string;
  /** Párrafo principal; admite <strong> y <code>. */
  explicacion: string;
  codigo: string;
  nota: { titulo: string; texto: string; tono: 'primario' | 'secundario' | 'aviso' };
  estilo: string;
}

export const ENCABEZADO = {
  titulo: 'Fundamentos de POO',
  intro: 'Los patrones de diseño están hechos con las piezas básicas de la programación orientada a objetos. Primero, qué son las clases, los objetos y las interfaces, y cómo se leen los diagramas de clases; después, cuatro pilares que definen cómo se construye un objeto y cuatro relaciones que definen cómo colaboran entre sí. Si estas piezas están claras, los patrones se entienden mucho más rápido.',
  descripcion: 'Abstracción, encapsulamiento, herencia y polimorfismo, y las relaciones entre clases (dependencia, asociación, agregación y composición), con ejemplos de código reales.',
  diagramaPilares: 'Los 4 pilares en un diagrama',
  tituloPilares: '1. Los cuatro pilares',
  diagramaRelaciones: 'Las relaciones en un diagrama UML',
  tituloRelaciones: '2. Las cuatro relaciones entre clases',
  ordenRelaciones: 'De menor a mayor acoplamiento',
  ademas: 'UML también representa la <strong>generalización</strong> (herencia, línea continua con triángulo hueco) y la <strong>realización</strong> (una clase implementa una interfaz, línea discontinua con triángulo hueco). Las verás en los diagramas de casi todos los patrones.',
  siguiente: 'Siguiente paso: principios de diseño',
};

export const PILARES: Pilar[] = [
  {
    id: 'abstraccion',
    nombre: 'Abstracción',
    lema: 'Quedarse con lo esencial',
    resumen: 'Modelas solo lo que el problema necesita de un concepto y dejas fuera los detalles.',
    explicacion: 'Abstraer es <strong>modelar solo lo que importa</strong> de un concepto para el problema que resuelves y dejar fuera el resto. Por ejemplo, para tu aplicación un "almacenamiento" es algo que guarda un archivo y devuelve su URL; cómo lo hace cada proveedor es un detalle. Las clases abstractas y las interfaces son las herramientas con las que se expresa esa idea en el código.',
    codigo: `// El modelo esencial: para la aplicación, "almacenar" es
// subir un archivo y obtener su URL. Nada más.
export interface Almacenamiento {
  subir(nombre: string, contenido: Buffer): Promise<string>;
  urlDe(id: string): string;
}

// Quien lo usa trabaja con esa idea simple, no con los detalles
// (regiones, firmas, reintentos) de un proveedor concreto.
export class GestorComprobantes {
  constructor(private readonly almacenamiento: Almacenamiento) {}

  guardar(nombre: string, pdf: Buffer): Promise<string> {
    return this.almacenamiento.subir(nombre, pdf);
  }
}`,
    nota: {
      tono: 'primario',
      titulo: 'Por qué importa',
      texto: 'GestorComprobantes no sabe nada del proveedor. Si mañana cambias de proveedor de almacenamiento, solo escribes otra implementación de <code>Almacenamiento</code>.',
    },
    estilo: 'bg-primary-container/15 text-primary-container border-primary-container/30',
  },
  {
    id: 'encapsulamiento',
    nombre: 'Encapsulamiento',
    lema: 'Proteger el estado',
    resumen: 'El objeto oculta sus datos: solo cambian a través de sus métodos, que cuidan sus reglas.',
    explicacion: 'Encapsular es reunir en un mismo objeto los datos y las operaciones que los modifican, y <strong>ocultar los datos</strong> para que solo puedan cambiar a través de esas operaciones. Así el objeto hace cumplir sus reglas (sus invariantes): por ejemplo, que el saldo nunca quede negativo.',
    codigo: `export class CuentaBancaria {
  // Estado privado: nadie desde fuera puede cambiar el saldo a su antojo
  private saldo: number;
  private movimientos: { fecha: Date; monto: number }[] = [];

  constructor(saldoInicial: number) {
    if (saldoInicial < 0) throw new Error('El saldo inicial no puede ser negativo.');
    this.saldo = saldoInicial;
  }

  // La única forma de modificar el saldo pasa por las reglas del negocio
  retirar(monto: number): void {
    if (monto <= 0) throw new Error('El monto debe ser positivo.');
    if (monto > this.saldo) throw new Error('Fondos insuficientes.');
    this.saldo -= monto;
    this.movimientos.push({ fecha: new Date(), monto: -monto });
  }

  obtenerSaldo(): number {
    return this.saldo; // se puede leer, no escribir
  }
}`,
    nota: {
      tono: 'secundario',
      titulo: 'Qué pasa sin él',
      texto: 'Si el saldo fuera público, cualquier parte del código podría dejarlo en negativo o cambiarlo sin registrar el movimiento, y nadie sabría desde dónde ocurrió.',
    },
    estilo: 'bg-secondary-container/15 text-secondary-container border-secondary-container/30',
  },
  {
    id: 'herencia',
    nombre: 'Herencia',
    lema: 'Reutilizar y especializar',
    resumen: 'Una clase hija reutiliza lo que hace su clase base y cambia solo lo que necesita distinto.',
    explicacion: 'Con la herencia, una clase hija <strong>reutiliza</strong> el comportamiento de una clase base y lo <strong>especializa</strong>: agrega lo que le falta o redefine lo que necesita distinto. Es útil, pero crea uno de los acoplamientos más fuertes que existen: la hija depende de los detalles de la base, y un cambio en la base puede romper a todas sus hijas.',
    codigo: `// Clase base con lo común a todos los notificadores
export abstract class Notificador {
  protected formatear(titulo: string, cuerpo: string): string {
    return '[' + new Date().toISOString() + '] ' + titulo.toUpperCase() + ': ' + cuerpo;
  }

  abstract enviar(destino: string, mensaje: string): Promise<void>;
}

// La subclase reutiliza el formato y especializa el envío
export class NotificadorSlack extends Notificador {
  constructor(private readonly webhookUrl: string) {
    super();
  }

  async enviar(canal: string, texto: string): Promise<void> {
    const cuerpo = this.formatear('Alerta del sistema', texto);
    await fetch(this.webhookUrl, { method: 'POST', body: JSON.stringify({ canal, cuerpo }) });
  }
}`,
    nota: {
      tono: 'aviso',
      titulo: 'Regla práctica',
      texto: 'Usa herencia cuando la hija realmente "es un" caso particular de la base y puede usarse en su lugar sin sorpresas (principio de Liskov). Si solo quieres reutilizar código, prefiere la composición.',
    },
    estilo: 'bg-tertiary-fixed-dim/15 text-tertiary-fixed-dim border-tertiary-fixed-dim/30',
  },
  {
    id: 'polimorfismo',
    nombre: 'Polimorfismo',
    lema: 'Un mensaje, muchas respuestas',
    resumen: 'Envías el mismo mensaje a objetos de clases distintas y cada uno responde a su manera.',
    explicacion: 'El polimorfismo permite enviar <strong>el mismo mensaje</strong> (llamar al mismo método) a objetos de clases distintas y que cada uno responda con su propia implementación. Quien envía el mensaje no necesita saber de qué clase es el objeto: solo que cumple el contrato.',
    codigo: `export interface MedioDePago {
  cobrar(monto: number): Promise<void>;
}

export class PagoTarjeta implements MedioDePago {
  async cobrar(monto: number) { /* autoriza con la pasarela de tarjetas */ }
}

export class PagoSaldo implements MedioDePago {
  async cobrar(monto: number) { /* descuenta del saldo a favor del cliente */ }
}

// Pago dividido: cada parte se cobra con su propio medio.
// El mismo mensaje (cobrar) y cada objeto responde a su manera.
export async function cobrarPedido(partes: { medio: MedioDePago; monto: number }[]) {
  for (const { medio, monto } of partes) {
    await medio.cobrar(monto);
  }
}

await cobrarPedido([
  { medio: new PagoTarjeta(), monto: 70 },
  { medio: new PagoSaldo(), monto: 30 },
]);`,
    nota: {
      tono: 'secundario',
      titulo: 'La base de muchos patrones',
      texto: 'Strategy, State, Command o Composite se apoyan en el polimorfismo. Es lo que permite reemplazar los <code>switch</code> sobre el tipo de objeto por una sola llamada.',
    },
    estilo: 'bg-primary-container/15 text-primary-container border-primary-container/30',
  },
];

export interface Relacion {
  id: string;
  nombre: string;
  subtitulo: string;
  /** Frase de la tarjeta de la lección en la portada /poo. */
  resumen: string;
  uml: string;
  etiqueta: string;
  texto: string;
  codigo: string;
  destacado: boolean;
}

export const RELACIONES: Relacion[] = [
  {
    id: 'dependencia',
    nombre: 'Dependencia',
    subtitulo: 'Uso temporal',
    resumen: 'Una clase usa a otra solo durante un método (como parámetro o variable local) y no la guarda.',
    uml: 'Línea discontinua con flecha abierta ( - - -> )',
    etiqueta: 'Acoplamiento más débil',
    texto: 'La clase A usa a la clase B solo durante una operación: B llega como parámetro o se crea dentro de un método. Cuando el método termina, A ya no guarda ninguna referencia a B.',
    codigo: `export class GeneradorFactura {
  // Dependencia: la calculadora llega como parámetro y solo se usa aquí
  emitir(items: Item[], pais: string, calculadora: CalculadoraImpuestos): Factura {
    const subtotal = items.reduce((total, i) => total + i.precio, 0);
    return new Factura(subtotal * (1 + calculadora.tasaPara(pais)));
  }
}`,
    destacado: false,
  },
  {
    id: 'asociacion',
    nombre: 'Asociación',
    subtitulo: 'Colaboración duradera',
    resumen: 'Una clase guarda a otra como atributo y colabora con ella, pero cada una existe por su cuenta.',
    uml: 'Línea continua; la flecha (opcional) indica quién conoce a quién',
    etiqueta: 'Referencia guardada',
    texto: 'La clase A guarda una referencia a la clase B como atributo y colabora con ella mientras exista, no solo durante un método. A no crea a B ni controla cuánto vive: cada objeto existe por su cuenta.',
    codigo: `export class CuentaUsuario {
  // Asociación: guarda una referencia al perfil, pero ambos viven por separado
  constructor(private readonly perfil: PerfilPublico) {}

  actualizarBiografia(texto: string): void {
    // Le pide al perfil que cambie; no toca sus datos directamente
    this.perfil.cambiarBiografia(texto);
  }
}`,
    destacado: false,
  },
  {
    id: 'agregacion',
    nombre: 'Agregación',
    subtitulo: 'Todo-parte débil',
    resumen: 'Un todo agrupa partes que llegan desde fuera y siguen existiendo si el todo desaparece.',
    uml: 'Línea con rombo hueco en el lado del todo ( ◇— )',
    etiqueta: 'Partes independientes',
    texto: 'Es un tipo especial de asociación, de "todo-parte": el todo agrupa partes que pueden existir sin él. Las partes suelen llegar desde fuera (por ejemplo, por el constructor) y pueden pertenecer a más de un todo a la vez.',
    codigo: `export class EquipoDesarrollo {
  // Agregación: los ingenieros existen antes que el equipo
  // y siguen existiendo si el equipo se disuelve
  constructor(private readonly integrantes: Ingeniero[]) {}

  habilidades(): string[] {
    return this.integrantes.flatMap((i) => i.habilidades);
  }
}`,
    destacado: false,
  },
  {
    id: 'composicion',
    nombre: 'Composición',
    subtitulo: 'Todo-parte fuerte',
    resumen: 'El todo crea sus partes y es su único dueño: si el todo desaparece, sus partes también.',
    uml: 'Línea con rombo relleno en el lado del todo ( ◆— )',
    etiqueta: 'Dueño del ciclo de vida',
    texto: 'El todo crea sus partes y es responsable de ellas. Las partes no se comparten y no tienen sentido fuera del todo: si el todo desaparece, ellas también.',
    codigo: `export class OrdenCompra {
  // Composición: la orden crea y es dueña de sus líneas.
  // Las líneas no tienen sentido fuera de su orden.
  private readonly lineas: LineaOrden[] = [];

  agregarProducto(productoId: string, cantidad: number, precio: number): void {
    this.lineas.push(new LineaOrden(productoId, cantidad, precio));
  }
}`,
    destacado: true,
  },
];

// ── Antes de empezar: las dos lecciones de base, para quien llega sin experiencia en POO ──

export interface Base {
  id: string;
  nombre: string;
  lema: string;
  /** Frase de la tarjeta de la lección en la portada /poo. */
  resumen: string;
  /** Párrafo principal; admite <strong> y <code>. */
  explicacion: string;
  /** Conceptos de la lección, uno por tarjeta. El texto admite <strong> y <code>. */
  piezas: { termino: string; icono: string; texto: string }[];
  codigo: string;
  /** Título del bloque de código. */
  tituloCodigo: string;
  nota: { titulo: string; texto: string };
}

export const BASES: Base[] = [
  {
    id: 'clases-objetos',
    nombre: 'Clases, objetos e interfaces',
    lema: 'El molde, los ejemplares y el contrato',
    resumen: 'Qué es una clase, qué es un objeto y para qué sirve una interfaz: las tres palabras que aparecen en todas las lecciones.',
    explicacion: 'Un programa orientado a objetos se arma con <strong>objetos</strong> que guardan datos y saben hacer cosas con ellos. Para no describir cada objeto por separado, se escribe una <strong>clase</strong>: el molde que dice qué datos tiene y qué puede hacer cada objeto de ese tipo. Y cuando varias clases distintas deben poder usarse igual, se define una <strong>interfaz</strong>: un contrato que dice qué métodos tienen que ofrecer, sin decir cómo.',
    piezas: [
      { termino: 'Clase', icono: 'category', texto: 'El molde. Declara los <strong>atributos</strong> (los datos, como <code>saldo</code>) y los <strong>métodos</strong> (lo que se puede hacer, como <code>depositar()</code>). Una clase sola no guarda ningún saldo: describe cómo será cada cuenta.' },
      { termino: 'Objeto', icono: 'deployed_code', texto: 'Un ejemplar concreto creado a partir de la clase con <code>new</code>. Cada objeto tiene sus propios valores: la cuenta de Ana tiene 500 y la de Luis 80, aunque las dos salen del mismo molde.' },
      { termino: 'Constructor', icono: 'build', texto: 'El método especial que se ejecuta al crear el objeto. Recibe los datos iniciales y deja el objeto listo para usarse, por ejemplo con un titular y un saldo inicial.' },
      { termino: 'Interfaz', icono: 'handshake', texto: 'Un contrato: la lista de métodos que una clase promete tener. No guarda datos ni dice cómo se hace nada. Sirve para que el resto del código dependa del contrato y no de una clase concreta.' },
    ],
    tituloCodigo: 'Una interfaz, una clase y dos objetos',
    codigo: `// El contrato: cualquier cosa que se pueda usar para pagar
interface Pagable {
  pagar(monto: number): boolean;
}

// El molde: los datos que tiene cada cuenta y lo que sabe hacer
class CuentaBancaria implements Pagable {
  private saldo: number;

  constructor(readonly titular: string, saldoInicial: number) {
    this.saldo = saldoInicial;
  }

  depositar(monto: number): void {
    this.saldo += monto;
  }

  pagar(monto: number): boolean {
    if (monto > this.saldo) return false;
    this.saldo -= monto;
    return true;
  }

  verSaldo(): number {
    return this.saldo;
  }
}

// Dos objetos del mismo molde, cada uno con sus propios valores
const cuentaDeAna = new CuentaBancaria('Ana', 500);
const cuentaDeLuis = new CuentaBancaria('Luis', 80);

cuentaDeAna.pagar(120);           // true: a Ana le quedan 380
cuentaDeLuis.pagar(120);          // false: Luis no tiene saldo suficiente

// Quien cobra solo conoce el contrato, no la clase
function cobrar(medio: Pagable, monto: number) {
  return medio.pagar(monto) ? 'Pagado' : 'Rechazado';
}`,
    nota: {
      titulo: 'Por qué importa para los patrones',
      texto: 'Casi todos los patrones dicen "programa contra una interfaz": la función <code>cobrar()</code> funciona con una cuenta bancaria, con una tarjeta o con cualquier clase nueva que cumpla <code>Pagable</code>, sin cambiar una línea. Esa idea es la base de todo lo que viene.',
    },
  },
  {
    id: 'diagramas-uml',
    nombre: 'Cómo leer un diagrama de clases',
    lema: 'Cajas, compartimentos y seis tipos de línea',
    resumen: 'La notación UML que usan todos los diagramas de la web: cómo se dibuja una clase y qué significa cada flecha.',
    explicacion: 'Un <strong>diagrama de clases</strong> muestra las clases de un diseño y cómo se relacionan, sin el ruido del código. Cada clase es una <strong>caja</strong> y cada relación es una <strong>línea</strong> con una punta distinta. Con saber leer la caja y las seis líneas de esta lección puedes entender el diagrama de cualquiera de los 23 patrones.',
    piezas: [
      { termino: 'La caja de una clase', icono: 'view_agenda', texto: 'Tiene tres partes: arriba el <strong>nombre</strong>, en el medio los <strong>atributos</strong> (<code>radio: number</code>) y abajo los <strong>métodos</strong> (<code>area(): number</code>). Después de los dos puntos va el tipo.' },
      { termino: 'Visibilidad', icono: 'visibility', texto: 'El símbolo antes de cada miembro dice quién puede usarlo: <code>+</code> público (cualquiera), <code>-</code> privado (solo la propia clase) y <code>#</code> protegido (la clase y sus hijas).' },
      { termino: 'Interfaces y clases abstractas', icono: 'label', texto: 'Una interfaz lleva la etiqueta <code>«interface»</code> sobre el nombre. Una clase abstracta y sus métodos abstractos se escriben en <em>cursiva</em>: no se pueden crear objetos de ella, solo de sus hijas.' },
      { termino: 'Las líneas', icono: 'conversion_path', texto: 'La forma de la punta dice el tipo de relación: <strong>triángulo hueco</strong> para heredar o implementar, <strong>flecha abierta</strong> para usar o conocer y <strong>rombo</strong> para "tener" partes. La tabla de abajo las resume.' },
    ],
    tituloCodigo: 'El mismo diagrama, en código',
    codigo: `abstract class Figura {                 // en cursiva en el diagrama
  protected color = 'negro';            // # color: string
  abstract area(): number;              // + area(): number (en cursiva)
  describir() { return \`Figura de área \${this.area()}\`; }
}

interface Dibujable {                   // «interface»
  dibujar(lienzo: Lienzo): void;
}

class Circulo extends Figura            // herencia: triángulo hueco, línea continua
  implements Dibujable {                // realización: triángulo hueco, línea discontinua
  private centro = new Punto(0, 0);     // composición: rombo relleno (el punto es suyo)

  constructor(
    private radio: number,              // - radio: number
    private estilo: Estilo,             // asociación: lo conoce siempre
  ) { super(); }

  area() { return Math.PI * this.radio ** 2; }

  dibujar(lienzo: Lienzo) {             // dependencia: solo lo usa en este método
    lienzo.trazar([this.centro]);
  }
}

class Plano {
  private figuras: Figura[] = [];       // agregación: rombo hueco (las figuras existen solas)
  agregar(f: Figura) { this.figuras.push(f); }
}`,
    nota: {
      titulo: 'Un truco para no confundirlas',
      texto: 'Pregúntate qué tan fuerte es el vínculo. <strong>Dependencia</strong>: lo usa un momento. <strong>Asociación</strong>: lo conoce siempre. <strong>Agregación</strong>: lo agrupa, pero vive por su cuenta. <strong>Composición</strong>: es parte de él y muere con él. Herencia e implementación responden a otra pregunta: "¿es un…?".',
    },
  },
];

/** Notación de las seis líneas de UML, para la tabla de la lección "Cómo leer un diagrama de clases". */
export const LINEAS_UML: { nombre: string; linea: 'continua' | 'discontinua'; punta: 'triangulo' | 'flecha' | 'rombo-hueco' | 'rombo-lleno'; significa: string; ejemplo: string }[] = [
  { nombre: 'Herencia (generalización)', linea: 'continua', punta: 'triangulo', significa: 'Es un tipo de: la hija hereda de la madre', ejemplo: 'Circulo → Figura' },
  { nombre: 'Implementación (realización)', linea: 'discontinua', punta: 'triangulo', significa: 'Cumple el contrato de una interfaz', ejemplo: 'Circulo → Dibujable' },
  { nombre: 'Dependencia', linea: 'discontinua', punta: 'flecha', significa: 'Lo usa un momento (parámetro o variable local)', ejemplo: 'Circulo → Lienzo' },
  { nombre: 'Asociación', linea: 'continua', punta: 'flecha', significa: 'Lo conoce de forma duradera (un atributo)', ejemplo: 'Circulo → Estilo' },
  { nombre: 'Agregación', linea: 'continua', punta: 'rombo-hueco', significa: 'Lo agrupa, pero la parte vive por su cuenta', ejemplo: 'Plano ◇ Figura' },
  { nombre: 'Composición', linea: 'continua', punta: 'rombo-lleno', significa: 'Es su dueño: la parte nace y muere con él', ejemplo: 'Circulo ◆ Punto' },
];
