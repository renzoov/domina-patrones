// Banco de preguntas de los principios de diseño (10 por principio), para el cuadro de ejercicios
// de cada lección. Por ahora no forman parte de los exámenes finales de /ejercicios.
import { banco } from './tipos.ts';

export const PREGUNTAS_DISENO = banco({
  encapsular: [
    ['¿Qué pide el principio "encapsula lo que varía"?',
      'Separar lo que cambia con frecuencia y ponerlo detrás de una forma estable de usarlo',
      ['Marcar como private todos los atributos que puedan cambiar de valor', 'Evitar que el código cambie una vez que pasó a producción', 'Guardar en constantes todos los números que aparezcan en el código'],
      'No habla de atributos privados ni de congelar el código: habla de aislar las partes que cambian para que, cuando cambien, el resto del sistema no se entere.'],
    ['¿Qué pregunta conviene hacerse para aplicar este principio?',
      '¿Qué va a cambiar aquí y con qué frecuencia?',
      ['¿Cuántas clases puedo crear para este problema?', '¿Qué patrón de diseño encaja con este código?', '¿Qué atributos debería ocultar con private?'],
      'El principio empieza por identificar la variación. Recién después se decide cómo aislarla: a veces con un patrón, a veces con una simple función aparte.'],
    ['¿Qué parte de este código conviene encapsular?',
      'Las reglas de comisión, que marketing cambia cada trimestre',
      ['El bucle for, porque podría escribirse con reduce', 'La llamada a sumar(ventas), porque calcula el total', 'El return, porque devuelve un objeto con dos datos'],
      'Lo que cambia con frecuencia son los porcentajes y condiciones de la comisión. El cierre de mes (sumar, redondear, devolver el resumen) es lo estable.',
      `
function cerrarMes(ventas: Venta[]) {
  let comisiones = 0;
  for (const venta of ventas) {
    // Marketing cambia estos números cada trimestre
    if (venta.monto > 10_000) comisiones += venta.monto * 0.05;
    else comisiones += venta.monto * 0.03;
  }
  return { total: sumar(ventas), comisiones: redondear(comisiones) };
}`],
    ['¿Qué síntoma indica que no se encapsuló lo que varía?',
      'Un cambio de negocio pequeño obliga a abrir y tocar código que no tiene que ver',
      ['El proyecto tiene muchos archivos pequeños con una función cada uno', 'Hay interfaces que hoy tienen una sola implementación', 'Las pruebas usan objetos falsos en lugar de los reales'],
      'Si cambiar un porcentaje te obliga a editar la función que cierra el mes (y te arriesgas a romper el redondeo), la parte variable está mezclada con la estable.'],
    ['Después de aplicar el principio, ¿qué hay que hacer para lanzar la campaña de verano?',
      'Escribir una nueva ReglaComision y pasársela a cerrarMes',
      ['Editar cerrarMes y agregar un if para la campaña de verano', 'Crear una subclase de cerrarMes que sobrescriba el cálculo', 'Copiar cerrarMes en cerrarMesVerano y cambiar los números'],
      'La regla variable tiene su propio lugar: una campaña nueva es una regla nueva. cerrarMes no se toca, así que no puede romperse.',
      `
interface ReglaComision {
  calcular(venta: Venta): number;
}

function cerrarMes(ventas: Venta[], regla: ReglaComision) {
  const comisiones = ventas.reduce((acc, v) => acc + regla.calcular(v), 0);
  return { total: sumar(ventas), comisiones: redondear(comisiones) };
}`],
    ['¿Qué papel cumple la interfaz ReglaComision?',
      'Es la forma estable de usar lo que cambia: cerrarMes solo conoce calcular()',
      ['Guarda los porcentajes de comisión de todas las campañas', 'Obliga a que todas las reglas usen los mismos porcentajes', 'Evita que se creen reglas nuevas sin permiso de marketing'],
      'La interfaz es el contrato entre la parte estable y la variable. Mientras una regla cumpla calcular(venta), cerrarMes puede usarla sin saber cómo calcula.'],
    ['¿Qué patrón aplica este principio para variar un algoritmo completo?',
      'Strategy',
      ['Singleton', 'Composite', 'Memento'],
      'Strategy encapsula cada algoritmo en su propia clase detrás de una interfaz común. Es justo lo que se hizo con las reglas de comisión.'],
    ['¿Qué variación aísla el patrón Factory Method?',
      'Qué clase concreta de objeto se crea',
      ['Cuántas instancias de una clase pueden existir', 'En qué orden se recorren los elementos de una colección', 'Cómo se guarda y se restaura el estado de un objeto'],
      'Cada patrón aísla un tipo de variación. En Factory Method lo que cambia es qué objeto se crea, y esa decisión queda en las subclases creadoras.'],
    ['Un equipo crea una interfaz para la fecha de cierre, otra para la moneda y otra para el formato del resumen, aunque nada de eso cambió en cinco años. ¿Qué pasó?',
      'Se encapsuló lo que no varía: más código sin ninguna ganancia',
      ['Se aplicó bien el principio, porque todo puede cambiar algún día', 'Se incumplió el principio de inversión de dependencias', 'Faltó convertir esas interfaces en clases abstractas'],
      'El principio pide aislar lo que cambia de verdad. Abstraer cosas estables "por si acaso" agrega piezas que hay que entender y mantener sin ningún beneficio.'],
    ['El enchufe de la pared no cambia aunque conectes una lámpara, un cargador o una licuadora. ¿Qué idea ilustra?',
      'Una forma estable de usar algo que varía',
      ['Una herencia entre aparatos eléctricos', 'Un objeto que controla cuántos aparatos existen', 'Un aparato que guarda su estado para restaurarlo'],
      'El enchufe es el contrato estable; los aparatos son la parte que varía. Cambias de aparato sin tocar la instalación eléctrica.'],
  ],

  interfaces: [
    ['¿Qué significa "programar contra interfaces"?',
      'Depender del contrato que ofrece algo, no de la clase concreta que lo implementa',
      ['Escribir una interfaz para cada clase del proyecto, aunque tenga una sola implementación', 'Usar solo interfaces y nunca clases concretas en el código', 'Programar primero la interfaz gráfica y después la lógica'],
      'Se trata de declarar parámetros, atributos y dependencias con el tipo más general que te sirva. No obliga a crear una interfaz por clase ni prohíbe las clases concretas.'],
    ['En este principio, ¿qué quiere decir "interfaz"?',
      'El contrato: qué operaciones ofrece algo, sin importar cómo las hace',
      ['Solo la palabra clave interface de lenguajes como Java o TypeScript', 'La pantalla con la que interactúa el usuario', 'La lista de atributos privados de una clase'],
      'Puede ser una interface, una clase abstracta o incluso un tipo de función. Lo importante es que expresa qué se puede pedir, no cómo se resuelve.'],
    ['¿Qué problema tiene este servicio?',
      'Está atado a un proveedor concreto: probarlo o cambiar de almacenamiento obliga a reescribirlo',
      ['Usa async, que hace el código más lento', 'Recibe la dependencia por el constructor en lugar de crearla', 'El método adjuntar tiene demasiados parámetros'],
      'ServicioAdjuntos depende de ClienteS3 y de detalles de su SDK (Bucket, Key, Body). Para guardar en disco o en memoria hay que tocar el servicio.',
      `
class ServicioAdjuntos {
  constructor(private readonly s3: ClienteS3) {}

  async adjuntar(ticketId: string, archivo: Archivo) {
    await this.s3.putObject({ Bucket: 'tickets', Key: ticketId, Body: archivo.datos });
  }
}`],
    ['Después de aplicar el principio, ¿qué tipo debería tener el parámetro del constructor de ServicioAdjuntos?',
      'AlmacenArchivos, una interfaz con guardar(ruta, datos)',
      ['ClienteS3, porque es el que se usa en producción', 'any, para que acepte cualquier cosa', 'AlmacenS3 | AlmacenEnMemoria, una unión de las clases concretas'],
      'Con la interfaz, el servicio acepta cualquier almacén que cumpla el contrato. Una unión de clases concretas obliga a modificar el tipo cada vez que aparece una nueva.'],
    ['¿Cuál es la ventaja más directa de depender de AlmacenArchivos en las pruebas?',
      'Se puede pasar un AlmacenEnMemoria y probar sin red ni credenciales',
      ['Las pruebas dejan de ser necesarias', 'El compilador comprueba que S3 está disponible', 'Las pruebas pueden escribir directamente en el bucket real'],
      'Como el servicio solo conoce el contrato, un sustituto en memoria basta: la prueba es rápida, repetible y no depende de servicios externos.'],
    ['¿Cuándo NO hace falta crear una interfaz?',
      'Cuando solo habrá una implementación y no necesitas sustituirla en las pruebas',
      ['Cuando la clase tiene más de tres métodos públicos', 'Cuando la clase pertenece a la lógica de negocio', 'Nunca: toda clase debería tener su interfaz'],
      'El principio se usa donde esperas varias implementaciones o quieres probar con un sustituto. Una interfaz por cada clase solo agrega archivos sin ganancia.'],
    ['¿Con qué principio SOLID está más relacionado "programa contra interfaces"?',
      'Inversión de dependencias (DIP)',
      ['Responsabilidad única (SRP)', 'Sustitución de Liskov (LSP)', 'Abierto/Cerrado (OCP)'],
      'Es la base práctica de DIP: los módulos de alto nivel dependen de abstracciones y los detalles (S3, la base de datos) implementan esas abstracciones.'],
    ['¿Qué patrón hace que una clase con otra interfaz encaje en el contrato que espera tu código?',
      'Adapter',
      ['Singleton', 'Memento', 'Builder'],
      'Adapter envuelve a la clase externa y la expone con la interfaz que tu código ya usa. Así el resto sigue programando contra su propio contrato.'],
    ['Un parámetro se declara como ConexionMySql aunque el método solo llama a consultar(sql). ¿Qué conviene hacer?',
      'Declararlo con un tipo que solo tenga consultar(sql), como BaseDeDatos',
      ['Dejarlo así, porque MySQL es la base de datos actual', 'Cambiarlo a any para no depender de nada', 'Copiar la clase ConexionMySql dentro del módulo'],
      'Usa el tipo más general que te sirva. Si el método solo necesita consultar, depender de toda la conexión de MySQL ata el código a un motor sin necesidad.'],
    ['Al pedir un taxi por una aplicación, te importa que te lleve a destino, no la marca del auto ni quién lo maneja. ¿Qué idea ilustra?',
      'Depender de lo que hace algo, no de quién lo hace',
      ['Heredar el comportamiento de una clase base', 'Mantener una única instancia compartida', 'Guardar el estado para restaurarlo después'],
      'Tú dependes del contrato (llevarte a destino). Cualquier conductor que lo cumpla sirve, igual que cualquier implementación que cumpla la interfaz.'],
  ],

  composicion: [
    ['¿Qué propone "prefiere la composición sobre la herencia"?',
      'Obtener comportamiento teniendo objetos que lo hacen y delegando en ellos',
      ['Prohibir la herencia en todo el proyecto', 'Componer las clases en archivos más pequeños', 'Heredar siempre de una única clase base común'],
      'En lugar de recibir comportamiento de una clase padre, el objeto lo obtiene de otros objetos que tiene y en los que delega. La herencia no se prohíbe.'],
    ['¿Qué síntoma indica que la herencia se está usando mal?',
      'Aparece una subclase por cada combinación de opciones, como ReportePdfFirmadoComprimido',
      ['Una clase hija sobrescribe un método de la base', 'La clase base es abstracta', 'Hay dos niveles de herencia en un árbol'],
      'Si cada opción independiente multiplica las subclases, la herencia está fijando combinaciones que deberían armarse libremente.'],
    ['Con 3 formatos y 2 pasos finales opcionales, ¿cuántas piezas hacen falta usando composición?',
      '5: una por formato y una por paso, que se combinan',
      ['12: una clase por cada combinación', '6: una por cada formato con cada paso', '1: una sola clase con todos los if'],
      'Con composición cada opción es una pieza y las combinaciones se arman al crear el objeto. Con herencia el número de clases crece de forma multiplicativa.'],
    ['¿Qué ventaja da la composición que la herencia no da?',
      'Cambiar o combinar comportamientos en tiempo de ejecución',
      ['El código se ejecuta más rápido', 'Ya no hacen falta interfaces', 'Las clases no necesitan constructor'],
      'La herencia fija la combinación al escribir la clase. Con composición puedes pasar otras piezas, o cambiarlas mientras el programa corre.'],
    ['¿Cómo se arma un reporte en PDF, firmado y comprimido con este diseño?',
      'new Reporte(new FormatoPdf(), [new Firma(certificado), new Compresion()])',
      ['Creando la subclase ReportePdfFirmadoComprimido', 'Agregando un if para cada opción dentro de exportar()', 'Heredando de FormatoPdf y de Firma a la vez'],
      'Cada opción es una pieza. El reporte las recibe y delega en ellas, así que cualquier combinación se arma sin clases nuevas.',
      `
interface Formato { generar(datos: Fila[]): Uint8Array; }
interface PasoFinal { aplicar(archivo: Uint8Array): Uint8Array; }

class Reporte {
  constructor(private readonly formato: Formato, private readonly pasos: PasoFinal[] = []) {}

  exportar(datos: Fila[]) {
    return this.pasos.reduce((archivo, paso) => paso.aplicar(archivo), this.formato.generar(datos));
  }
}`],
    ['¿Cuándo sigue siendo correcto usar herencia?',
      'Cuando hay una relación "es un" estable y la hija cumple todo el contrato de la base',
      ['Cuando solo quieres reutilizar un par de métodos de otra clase', 'Cuando necesitas combinar opciones independientes', 'Nunca: siempre es mejor la composición'],
      'La herencia es válida si la subclase puede usarse en lugar de la base sin sorpresas (Liskov). El problema es usarla solo para reutilizar código.'],
    ['¿Por qué la herencia crea un acoplamiento fuerte?',
      'La hija depende de los detalles de la base: un cambio en la base puede romper a todas las hijas',
      ['Porque la hija no puede tener atributos propios', 'Porque obliga a usar interfaces', 'Porque cada hija necesita su propio archivo'],
      'La subclase conoce y depende de cómo está hecha la base. Con composición solo se depende del contrato de la pieza que se usa.'],
    ['¿Qué patrón aplica este principio para sumar comportamiento envolviendo un objeto?',
      'Decorator',
      ['Template Method', 'Singleton', 'Prototype'],
      'Decorator compone: cada decorador tiene el objeto que envuelve y delega en él. Template Method, en cambio, se basa en herencia.'],
    ['Una clase Pato hereda de Ave para reutilizar volar(), y luego aparece PatoDeGoma, que no vuela. ¿Qué solución sigue el principio?',
      'Darle a cada pato un objeto ModoDeVuelo (que vuela o no) y delegar en él',
      ['Sobrescribir volar() en PatoDeGoma para que lance un error', 'Crear AveQueNoVuela y duplicar el resto del código', 'Agregar un if en Ave según el tipo de pato'],
      'Con composición el comportamiento de vuelo es una pieza que se elige para cada pato. Lanzar un error en la subclase rompe el contrato de la base.'],
    ['Un teléfono no hereda de "cámara" ni de "GPS": los tiene como piezas y las usa. ¿Qué idea ilustra?',
      'Composición: obtener capacidades teniendo objetos que las ofrecen',
      ['Herencia múltiple', 'Polimorfismo por sobrecarga', 'Encapsulamiento del estado'],
      'El teléfono combina piezas independientes y delega en ellas. Puede cambiar de cámara sin dejar de ser un teléfono.'],
  ],

  acoplamiento: [
    ['¿Qué busca el principio de acoplamiento débil?',
      'Que los objetos que colaboran sepan lo mínimo el uno del otro',
      ['Que los objetos no colaboren nunca entre sí', 'Que cada clase tenga como máximo un método', 'Que todo el sistema esté en un solo módulo'],
      'Los objetos colaboran, pero conocen solo lo que pueden pedirse, no cómo funcionan por dentro. Así los cambios de uno afectan poco al otro.'],
    ['¿Acoplamiento débil significa cero acoplamiento?',
      'No: algo tiene que conectar las piezas, pero a través de contratos pequeños y estables',
      ['Sí: ningún objeto debería conocer a otro', 'Sí: todo debe comunicarse por variables globales', 'No: significa que todo dependa de una clase central'],
      'Sin ninguna conexión no habría sistema. La idea es que la conexión pase por una interfaz o un evento, no por los detalles internos de cada módulo.'],
    ['¿Qué problema tiene este código?',
      'Inventario conoce a todos los que reaccionan a una devolución: cada interesado nuevo obliga a modificarlo',
      ['Usa new, que siempre está prohibido', 'registrarDevolucion debería ser estático', 'El stock debería guardarse en un archivo'],
      'Inventario está acoplado a contabilidad, correo y métricas. Un cuarto interesado obliga a tocarlo, y una caída del correo puede bloquear las devoluciones.',
      `
class Inventario {
  registrarDevolucion(item: Item) {
    this.stock.sumar(item);
    new Contabilidad().emitirNotaCredito(item);
    new ServicioCorreo().avisarCliente(item.pedidoId);
    new PanelMetricas().incrementar('devoluciones');
  }
}`],
    ['En la versión con eventos, ¿qué hace Inventario al registrar una devolución?',
      'Suma el stock y publica el evento "devolucion-registrada"',
      ['Llama uno por uno a los servicios interesados', 'Espera a que todos los servicios confirmen antes de seguir', 'Guarda la lista de servicios interesados en su constructor'],
      'Inventario solo anuncia lo que pasó. Cada interesado se suscribe por su cuenta, sin que Inventario sepa quiénes son.'],
    ['Con el bus de eventos, ¿qué hay que hacer para que bodega también reaccione a una devolución?',
      'Suscribir a bodega al evento, sin tocar Inventario',
      ['Agregar una llamada a bodega dentro de registrarDevolucion', 'Crear una subclase InventarioConBodega', 'Pasar bodega como parámetro en cada devolución'],
      'Con acoplamiento débil, sumar un interesado no modifica a quien publica. Esa es justamente la ganancia del diseño.'],
    ['¿Qué patrón aplica este principio con suscriptores que reciben avisos de un sujeto?',
      'Observer',
      ['Prototype', 'Builder', 'Flyweight'],
      'En Observer el sujeto solo conoce una interfaz de suscriptor. Puede tener cualquier cantidad de suscriptores sin depender de sus clases concretas.'],
    ['¿Qué otro patrón reduce el acoplamiento poniendo un objeto que coordina a los demás?',
      'Mediator',
      ['Memento', 'Singleton', 'Prototype'],
      'Con Mediator los componentes no se llaman entre sí: avisan al mediador y él decide qué hacer. Cada componente depende solo del mediador.'],
    ['¿Cuál es una señal de acoplamiento fuerte?',
      'Cambiar un detalle interno de un módulo obliga a modificar otros que no tenían que ver',
      ['Un módulo usa una interfaz pequeña para hablar con otro', 'Un módulo publica eventos que otros escuchan', 'Las dependencias llegan por el constructor'],
      'Si un cambio interno se propaga a otros módulos, es porque esos módulos conocían más de lo necesario.'],
    ['¿Qué costo tiene desacoplar con eventos?',
      'El flujo es más difícil de seguir: al leer registrarDevolucion ya no ves todo lo que ocurre',
      ['El código deja de compilar', 'Ya no se pueden escribir pruebas', 'Obliga a usar una sola base de datos'],
      'El acoplamiento débil tiene un precio: lo que antes se veía en un solo método ahora está repartido entre suscriptores. Por eso conviene registrar y documentar los eventos.'],
    ['Una radio emite su señal sin saber cuántas personas la escuchan ni quiénes son. ¿Qué idea ilustra?',
      'Acoplamiento débil: quien emite no conoce a quienes reciben',
      ['Herencia entre emisoras', 'Un objeto que crea copias de sí mismo', 'Una única instancia compartida'],
      'La emisora publica y cada oyente sintoniza por su cuenta. Se pueden sumar oyentes sin cambiar nada en la emisora.'],
  ],

  demeter: [
    ['¿Con qué otro nombre se conoce el principio del menor conocimiento?',
      'Ley de Demeter',
      ['Principio de Hollywood', 'Ley de Conway', 'Principio de Pareto'],
      'Se llama así por el proyecto Demeter, donde se formuló. El principio de Hollywood es otra idea ("no nos llames, nosotros te llamamos").'],
    ['Según este principio, ¿a qué objetos puede llamar un método?',
      'A su propio objeto, a sus parámetros, a los objetos que crea y a sus atributos directos',
      ['A cualquier objeto al que pueda llegar encadenando propiedades', 'Solo a objetos que sean de su misma clase', 'Solo a objetos globales del sistema'],
      'Son sus "vecinos cercanos". Lo que evita es atravesar esos objetos para llegar a los objetos de otros.'],
    ['¿Qué problema tiene esta línea?',
      'Depende de cómo están armados por dentro el pedido, el cliente y la dirección',
      ['Tiene demasiados puntos y eso siempre es un error', 'Es más lenta que guardar la zona en una variable global', 'zonaReparto debería ser un número'],
      'Si cambia cómo se guarda la dirección, se rompen todos los lugares que recorren esa cadena, aunque no tengan nada que ver con direcciones.',
      `
const zona = pedido.cliente.direccion.distrito.zonaReparto;`],
    ['¿Cómo se corrige pedido.cliente.direccion.distrito.zonaReparto?',
      'Pidiéndole al pedido lo que se necesita: pedido.zonaReparto()',
      ['Haciendo públicos todos los atributos para acceder más fácil', 'Guardando la cadena en una función utilitaria global', 'Copiando la dirección dentro del despacho'],
      'Se le pide al objeto que tienes que haga el trabajo o te dé lo que necesitas. Pedido delega en Cliente, y Cliente en su dirección.'],
    ['¿Este código incumple la Ley de Demeter?',
      'No: encadena operaciones sobre el mismo arreglo, no atraviesa objetos ajenos',
      ['Sí: tiene más de dos puntos en una línea', 'Sí: filter y map son de otra clase', 'No, pero solo porque los arreglos son inmutables'],
      'No se trata de contar puntos. Encadenar métodos de un mismo objeto, como un arreglo o un builder, no depende de la estructura interna de nadie.',
      `
const nombres = clientes
  .filter((c) => c.activo)
  .map((c) => c.nombre)
  .sort();`],
    ['¿Qué ganas al seguir este principio?',
      'Los cambios en la estructura interna de un objeto no se propagan a quienes lo usan',
      ['El código se ejecuta más rápido', 'Ya no hace falta escribir métodos', 'Todos los atributos pueden ser públicos'],
      'Si nadie atraviesa a Cliente para llegar a su dirección, cambiar cómo se guarda la dirección solo afecta a Cliente.'],
    ['¿Qué riesgo tiene aplicar el principio sin criterio?',
      'Llenar las clases de métodos que solo reenvían llamadas a otros objetos',
      ['Que las clases queden demasiado pequeñas', 'Que el compilador rechace el código', 'Que se pierda el encapsulamiento'],
      'Si se crean métodos de paso para todo, las clases se llenan de delegaciones sin sentido. Conviene aplicarlo donde la cadena expone estructura que puede cambiar.'],
    ['¿Qué patrón ayuda a cumplir este principio ofreciendo un punto de entrada simple a un subsistema?',
      'Facade',
      ['Prototype', 'Flyweight', 'Visitor'],
      'Con una fachada, el cliente habla con un solo objeto en lugar de recorrer las clases internas del subsistema.'],
    ['¿Qué principio de POO protege también este principio?',
      'El encapsulamiento: los objetos no exponen su estructura interna',
      ['La herencia: las clases hijas conocen a las bases', 'El polimorfismo por sobrecarga de métodos', 'La agregación de objetos globales'],
      'Una cadena que atraviesa objetos depende de su estructura interna. Pedir el resultado al objeto mantiene oculto cómo lo calcula.'],
    ['En un restaurante le pides el plato al mesero, no entras a la cocina a buscar al cocinero. ¿Qué idea ilustra?',
      'Hablar solo con tu vecino cercano y que él se encargue del resto',
      ['Heredar las recetas del cocinero', 'Crear un cocinero nuevo por cada pedido', 'Guardar una copia de la cocina en tu mesa'],
      'Tú hablas con el mesero, que es tu colaborador directo. Cómo está organizada la cocina no es asunto tuyo.'],
  ],
});
