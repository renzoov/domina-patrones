// Banco de preguntas de "Patrones que se confunden" (5 por comparación), para el cuadro de
// ejercicios de cada lección. Cada pregunta obliga a elegir entre los patrones que se comparan.
import { banco } from './tipos.ts';

export const PREGUNTAS_CONFUSIONES = banco({
  'strategy-state': [
    ['Un pedido pasa solo de "pagado" a "enviado" y luego a "entregado", y en cada etapa responde distinto a cancelar(). ¿Qué patrón encaja?',
      'State: el pedido cambia de objeto auxiliar por sí mismo a medida que avanza',
      ['Strategy: el cliente elige cómo cancelar el pedido', 'Command: cada etapa es una acción que se puede deshacer', 'Template Method: las etapas son pasos de un algoritmo fijo'],
      'Lo que varía es la etapa del ciclo de vida, y quien la cambia es el propio pedido al recibir eventos. Eso es State. En Strategy, el objeto auxiliar lo elige alguien de fuera.'],
    ['Un checkout permite que el usuario elija pagar con tarjeta, transferencia o billetera digital. ¿Qué patrón encaja?',
      'Strategy: el cliente elige una de varias formas de hacer la misma tarea',
      ['State: el pago pasa de un estado a otro', 'Adapter: cada medio de pago tiene otra interfaz', 'Abstract Factory: cada medio de pago es una familia de objetos'],
      'Las tres opciones resuelven la misma tarea (cobrar) y quien decide es el usuario, desde fuera. El checkout no cambia de medio de pago por sí mismo.'],
    ['¿Cuál es la diferencia principal entre Strategy y State?',
      'Quién cambia el objeto auxiliar: en Strategy lo elige alguien de fuera; en State lo cambia el propio objeto',
      ['Strategy usa interfaces y State usa herencia', 'State solo sirve para máquinas de estados con más de tres estados', 'Strategy no se puede cambiar en ejecución y State sí'],
      'Su estructura en UML es casi idéntica: un contexto que delega en una interfaz. La diferencia está en la intención y en quién decide el cambio.'],
    ['En este código, ¿qué patrón se está aplicando?',
      'State: cada estado decide cuál es el siguiente',
      ['Strategy: el semáforo recibe la luz desde fuera', 'Observer: el semáforo avisa a los autos', 'Chain of Responsibility: cada luz pasa la petición a la siguiente'],
      'La transición la hace el propio estado (Rojo devuelve Verde). El semáforo no recibe una estrategia desde fuera: avanza solo por su ciclo.',
      `
interface Luz { siguiente(): Luz }
class Rojo implements Luz { siguiente() { return new Verde(); } }
class Verde implements Luz { siguiente() { return new Amarillo(); } }
class Amarillo implements Luz { siguiente() { return new Rojo(); } }

class Semaforo {
  private luz: Luz = new Rojo();
  avanzar() { this.luz = this.luz.siguiente(); }
}`],
    ['Un estacionamiento cobra con una tarifa por hora, plana o de abonado, que se fija al emitir el ticket y no cambia. ¿Qué patrón conviene para la tarifa?',
      'Strategy, porque la tarifa se elige desde fuera y casi no cambia durante la vida del ticket',
      ['State, porque el ticket tiene estados', 'Singleton, porque hay una sola tarifa por estacionamiento', 'Decorator, porque cada tarifa añade un recargo'],
      'La tarifa es una forma de calcular el precio que se elige al principio. El ciclo abierto → pagado → cerrado sí sería State, pero es otro problema dentro del mismo ticket.'],
  ],
  'decorator-proxy-adapter': [
    ['El SDK de una mensajería trabaja en gramos y dólares, y tu tienda usa kilos y soles. ¿Qué patrón traduce una interfaz a la otra?',
      'Adapter',
      ['Decorator', 'Proxy', 'Facade'],
      'Adapter existe para cambiar la interfaz: tu código habla con la interfaz que espera y el adaptador traduce hacia el SDK.'],
    ['Quieres sumar un recargo por combustible y otro por seguro al costo de envío, y activarlos según la campaña. ¿Qué patrón encaja?',
      'Decorator: cada recargo envuelve al cotizador con la misma interfaz y añade su parte',
      ['Adapter: cada recargo traduce la cotización', 'Proxy: cada recargo controla el acceso al cotizador', 'Composite: cada recargo es una hoja de un árbol'],
      'Los recargos añaden comportamiento sin cambiar la interfaz, y se pueden apilar en cualquier combinación. Eso es Decorator.'],
    ['Cada consulta al cotizador externo tarda y cuesta dinero, así que quieres guardar en caché las respuestas repetidas. ¿Qué patrón encaja?',
      'Proxy: se pone delante del objeto real con la misma interfaz y controla cuándo se le llama',
      ['Decorator: añade la caché como un recargo más', 'Adapter: traduce las respuestas a la caché', 'Flyweight: comparte las respuestas entre clientes'],
      'Un proxy de caché decide si hace falta llegar al objeto real. No añade una funcionalidad nueva para el cliente: controla el acceso.'],
    ['¿Qué tienen en común Decorator, Proxy y Adapter?',
      'Los tres envuelven a otro objeto y le reenvían las llamadas',
      ['Los tres cambian la interfaz del objeto envuelto', 'Los tres crean el objeto que envuelven', 'Los tres sirven para recorrer colecciones'],
      'Los tres son envoltorios. Lo que los separa es para qué: Adapter cambia la interfaz, Decorator añade comportamiento y Proxy controla el acceso.'],
    ['¿Qué patrón se está aplicando en este código?',
      'Decorator: misma interfaz y añade comportamiento antes de delegar',
      ['Adapter: cambia la interfaz de Cotizador', 'Proxy: impide que se llame al cotizador real', 'Bridge: separa la cotización de su implementación'],
      'ConSeguro implementa la misma interfaz que el objeto que envuelve, delega en él y suma algo al resultado. Se podría envolver otra vez con otro recargo.',
      `
interface Cotizador { costo(kilos: number): number }

class ConSeguro implements Cotizador {
  constructor(private interno: Cotizador) {}
  costo(kilos: number) {
    return this.interno.costo(kilos) + 2.5;
  }
}`],
  ],
  'facade-mediator': [
    ['Al dar de alta a una persona hay que tocar planilla, accesos, correo y equipos, y quieres una sola llamada darDeAlta(). ¿Qué patrón encaja?',
      'Facade: una entrada simple a un subsistema cuyas clases no saben que existe',
      ['Mediator: coordina a planilla, accesos y correo entre sí', 'Adapter: traduce la planilla a accesos', 'Command: convierte el alta en un objeto'],
      'Planilla, accesos y correo no se hablan entre sí ni conocen a la fachada. La fachada solo simplifica su uso para quien da el alta.'],
    ['En un formulario, el área limita los cargos y el cargo fija el rango de sueldo. Hoy cada campo llama a los otros. ¿Qué patrón ordena esto?',
      'Mediator: los campos avisan a un coordinador y él decide qué cambia en los demás',
      ['Facade: el formulario se vuelve una entrada simple', 'Observer: cada campo se suscribe a todos los demás', 'Composite: los campos forman un árbol'],
      'El problema es que los componentes se conocen y se llaman entre sí. Mediator corta esas conexiones: cada campo solo habla con el mediador.'],
    ['¿Cuál es la diferencia clave entre Facade y Mediator?',
      'Las clases detrás de una fachada no la conocen; los componentes de un mediador sí hablan con él',
      ['Facade siempre es un Singleton y Mediator no', 'Mediator simplifica un subsistema y Facade coordina componentes', 'Facade solo se usa en el servidor y Mediator solo en la interfaz'],
      'La comunicación en Facade va en un solo sentido (de la fachada al subsistema). En Mediator va en los dos sentidos: los componentes avisan al mediador y él les responde.'],
    ['¿Qué patrón se está aplicando en este código?',
      'Mediator: los campos no se conocen entre sí y avisan de sus cambios al formulario',
      ['Facade: el formulario esconde a los campos', 'Observer: cada campo observa a los otros', 'Proxy: el formulario controla el acceso a los campos'],
      'Area y Cargo no tienen referencias entre sí: avisan a FormularioAlta, que decide qué actualizar. Eso es un mediador.',
      `
class FormularioAlta {
  constructor(private area: CampoArea, private cargo: CampoCargo, private sueldo: CampoSueldo) {
    area.alCambiar = () => this.cargo.limitarA(area.valor);
    cargo.alCambiar = () => this.sueldo.ajustarRango(cargo.valor);
  }
}`],
    ['Si los componentes que coordinas tuvieran que avisarse unos a otros en lugar de usar una fachada, ¿qué pista te da eso?',
      'Que el problema es de coordinación entre piezas, y eso apunta a Mediator',
      ['Que necesitas una fachada más grande', 'Que conviene unir todos los componentes en una sola clase', 'Que hay que usar herencia entre los componentes'],
      'Facade sirve cuando el cliente necesita una forma simple de usar muchas clases. Si las piezas necesitan reaccionar entre sí, lo que falta es un coordinador.'],
  ],
  'factory-method-abstract-factory': [
    ['Una distribuidora emite factura, guía de despacho y nota de crédito, y los tres deben ser del mismo país. ¿Qué patrón encaja?',
      'Abstract Factory: una fábrica por país crea la familia completa de documentos',
      ['Factory Method: un método crea la factura según el país', 'Builder: arma los tres documentos paso a paso', 'Prototype: copia los documentos de otro país'],
      'Lo que varía es una familia de objetos que deben combinar entre sí. Una fábrica de Perú nunca mezclaría una factura peruana con una guía chilena.'],
    ['Un sistema de reportes solo necesita crear el exportador adecuado (PDF o Excel), y cada tipo de reporte decide cuál. ¿Qué patrón encaja?',
      'Factory Method: una subclase decide qué producto crear',
      ['Abstract Factory: crea una familia de exportadores', 'Singleton: hay un único exportador', 'Strategy: el usuario elige el exportador'],
      'Varía un solo producto y la decisión está en la subclase. No hay una familia de objetos que deban ir juntos.'],
    ['¿Cuál es la diferencia principal entre Factory Method y Abstract Factory?',
      'Factory Method crea un producto; Abstract Factory crea una familia de productos relacionados',
      ['Factory Method usa interfaces y Abstract Factory no', 'Abstract Factory solo crea objetos de una clase', 'Factory Method siempre es estático'],
      'La pregunta para decidir es cuántos objetos varían juntos: si es uno, Factory Method; si son varios que deben combinar, Abstract Factory.'],
    ['¿Qué patrón muestra este código?',
      'Abstract Factory: una interfaz con varios métodos de creación para una misma familia',
      ['Factory Method: un único método que crea un producto', 'Builder: construye un documento por partes', 'Facade: simplifica la emisión de documentos'],
      'DocumentosPais tiene un método por cada producto de la familia. Cada implementación (Perú, Chile) crea documentos que combinan entre sí.',
      `
interface DocumentosPais {
  factura(): Factura;
  guia(): GuiaDespacho;
  notaCredito(): NotaCredito;
}
class DocumentosPeru implements DocumentosPais { /* ... */ }
class DocumentosChile implements DocumentosPais { /* ... */ }`],
    ['¿Qué relación suele haber entre los dos patrones?',
      'Cada método de una Abstract Factory suele ser, por dentro, un Factory Method',
      ['Abstract Factory reemplaza siempre a Factory Method', 'No se pueden usar juntos en un mismo sistema', 'Factory Method es la versión con herencia múltiple de Abstract Factory'],
      'Una fábrica abstracta agrupa varios métodos de creación. Cada uno, implementado en una subclase concreta, es un Factory Method.'],
  ],
  'command-strategy': [
    ['En un editor de fotos, el usuario recorta, rota y pone marca de agua, y quiere poder deshacer cada paso. ¿Qué patrón encaja?',
      'Command: cada edición es un objeto que se guarda en un historial y sabe deshacerse',
      ['Strategy: cada edición es una forma de procesar la imagen', 'State: la imagen cambia de estado', 'Decorator: cada edición envuelve a la imagen'],
      'Lo importante es tratar la acción como un dato: guardarla en una lista y poder revertirla. Eso es Command.'],
    ['La imagen final se puede comprimir en WebP, AVIF o JPEG, según lo que elija el usuario. ¿Qué patrón encaja?',
      'Strategy: son formas distintas de hacer la misma tarea',
      ['Command: cada formato es una acción', 'Factory Method: cada formato es un producto', 'Adapter: cada formato tiene otra interfaz'],
      'Los tres formatos resuelven la misma tarea (comprimir) de maneras distintas. No hace falta guardarlos ni deshacerlos.'],
    ['¿Qué distingue a un comando de una estrategia?',
      'Un comando es una acción concreta que se puede guardar, encolar o deshacer; una estrategia es una forma de hacer una tarea',
      ['Un comando no puede tener parámetros y una estrategia sí', 'Las estrategias se guardan en un historial y los comandos no', 'Un comando siempre usa herencia'],
      'Los dos convierten un comportamiento en objeto, pero con intenciones distintas: el comando representa "qué hacer", la estrategia "cómo hacerlo".'],
    ['¿Qué patrón muestra este código?',
      'Command: la acción guarda lo necesario para deshacerse',
      ['Strategy: Rotar es una forma de procesar la imagen', 'Memento: Rotar guarda el estado completo de la imagen', 'Template Method: ejecutar y deshacer son pasos fijos'],
      'Rotar encapsula una acción concreta con sus datos (los grados) y sabe revertirla. Por eso se puede apilar en un historial.',
      `
interface Edicion { ejecutar(): void; deshacer(): void }

class Rotar implements Edicion {
  constructor(private imagen: Imagen, private grados: number) {}
  ejecutar() { this.imagen.rotar(this.grados); }
  deshacer() { this.imagen.rotar(-this.grados); }
}`],
    ['Un sistema encola tareas para que un proceso las ejecute más tarde, aunque el servidor se reinicie. ¿Qué patrón conviene para las tareas?',
      'Command, porque cada tarea es un objeto con todo lo necesario para ejecutarse después',
      ['Strategy, porque cada tarea es una forma de procesar', 'Observer, porque el proceso escucha la cola', 'Singleton, porque hay una sola cola'],
      'Encolar, guardar y ejecutar más tarde son los usos típicos de Command: la acción se vuelve un dato que viaja.'],
  ],
  'template-method-strategy': [
    ['Todas las importaciones de precios siguen los mismos pasos (leer, validar, guardar, avisar) y solo cambia cómo se lee el archivo. Quieres resolverlo con herencia. ¿Qué patrón encaja?',
      'Template Method: la clase base fija los pasos y cada subclase completa el de lectura',
      ['Strategy: se pasa el lector como pieza', 'Builder: se arma la importación paso a paso', 'Chain of Responsibility: cada paso pasa al siguiente'],
      'Hay un proceso fijo donde solo cambia un paso, y la variación se resuelve con subclases. Eso es Template Method.'],
    ['Quieres poder cambiar el lector de archivos en ejecución, sin crear una subclase por formato. ¿Qué patrón encaja?',
      'Strategy: el importador recibe el lector como un objeto',
      ['Template Method: cada formato es una subclase', 'State: el importador cambia de formato solo', 'Adapter: el lector traduce el archivo'],
      'Con composición, el algoritmo variable se pasa como pieza y se puede cambiar sin tocar la jerarquía de clases.'],
    ['¿Cuál es la diferencia principal entre Template Method y Strategy?',
      'Template Method varía pasos con herencia; Strategy varía el algoritmo con composición',
      ['Template Method se usa solo con clases abstractas de un método', 'Strategy no permite reutilizar código común', 'Los dos son el mismo patrón con distinto nombre'],
      'En Template Method la subclase completa huecos de un esqueleto. En Strategy se entrega un objeto al contexto y se puede reemplazar.'],
    ['¿Qué patrón muestra este código?',
      'Template Method: importar() fija el orden y leer() lo completa cada subclase',
      ['Strategy: Importacion recibe un lector', 'Factory Method: leer() crea un objeto', 'Facade: importar() simplifica el subsistema'],
      'El método importar() es el esqueleto y no se redefine. Las subclases solo completan leer(): un paso del algoritmo.',
      `
abstract class Importacion {
  importar(archivo: string) {
    const filas = this.leer(archivo);
    validar(filas);
    guardar(filas);
    avisar();
  }
  protected abstract leer(archivo: string): Fila[];
}
class ImportacionCsv extends Importacion { /* leer() con CSV */ }`],
    ['Ya tienes un Template Method y ahora necesitas combinar dos variaciones (formato de lectura y forma de aviso). ¿Qué riesgo aparece?',
      'Que la herencia obligue a crear una subclase por cada combinación, y convenga pasar a Strategy',
      ['Que deje de compilar porque solo se permite un método abstracto', 'Que Template Method no permita más de dos subclases', 'Ninguno: la herencia escala bien con cualquier número de variaciones'],
      'Con dos ejes de variación, las subclases se multiplican (CSV con correo, CSV con Slack…). Separar cada variación en su estrategia evita esa explosión.'],
  ],
});
