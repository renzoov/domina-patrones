// Autor de cada lección (nivel 2 de "Quién lo creó"): se muestra bajo el título de la lección.
// La clave es el id de progreso de la lección (poo:herencia, solid:lsp, diseno:demeter…).
// Las lecciones sin autor propio (las relaciones entre clases y los patrones) no llevan entrada.

export interface AutorLeccion {
  /** «Formulado por», «Idea de», «Creado por»… */
  verbo: string;
  nombres: string;
  anio: string;
  /** Una o dos frases con la obra y el contexto; se permiten <b> y <i>. */
  nota: string;
}

export const AUTORES: Record<string, AutorLeccion> = {
  // POO · Antes de empezar
  'poo:clases-objetos': {
    verbo: 'Creado por', nombres: 'Ole-Johan Dahl y Kristen Nygaard', anio: '1967',
    nota: 'Las clases y los objetos aparecieron por primera vez en <b>Simula 67</b>, el lenguaje que diseñaron en Noruega para simular sistemas del mundo real.',
  },
  'poo:diagramas-uml': {
    verbo: 'Creado por', nombres: 'Grady Booch, James Rumbaugh e Ivar Jacobson', anio: '1997',
    nota: 'Cada uno tenía su propia notación para dibujar clases. Las unieron en el <b>UML</b> (Lenguaje Unificado de Modelado), que en 1997 pasó a ser un estándar. Se les conoce como <b>"los tres amigos"</b>.',
  },

  // POO · Los 4 pilares
  'poo:abstraccion': {
    verbo: 'Idea de', nombres: 'Barbara Liskov', anio: '1974',
    nota: 'Con Stephen Zilles propuso los <b>tipos abstractos de datos</b>: usar un tipo por lo que hace, sin conocer cómo está hecho por dentro. Los llevó a la práctica en su lenguaje <b>CLU</b>.',
  },
  'poo:encapsulamiento': {
    verbo: 'Idea de', nombres: 'David Parnas', anio: '1972',
    nota: 'En su artículo <i>On the Criteria To Be Used in Decomposing Systems into Modules</i> formuló el <b>ocultamiento de información</b>: cada módulo esconde sus decisiones internas detrás de lo que muestra.',
  },
  'poo:herencia': {
    verbo: 'Creada por', nombres: 'Ole-Johan Dahl y Kristen Nygaard', anio: '1967',
    nota: '<b>Simula 67</b> permitió que una clase partiera de otra (las <b>subclases</b>), inspirados en las <i>record classes</i> que había propuesto Tony Hoare en 1966.',
  },
  'poo:polimorfismo': {
    verbo: 'Nombrado por', nombres: 'Christopher Strachey', anio: '1967',
    nota: 'Puso nombre al polimorfismo y distinguió sus tipos. El que usa la POO, el <b>polimorfismo por subtipos</b>, llegó ese mismo año con los <b>métodos virtuales</b> de Simula 67.',
  },

  // Principios · SOLID
  'solid:srp': {
    verbo: 'Formulado por', nombres: 'Robert C. Martin', anio: '2002',
    nota: 'Lo publicó en su libro <b>Agile Software Development</b>, a partir de la idea de <b>cohesión</b> de Tom DeMarco y Meilir Page-Jones.',
  },
  'solid:ocp': {
    verbo: 'Formulado por', nombres: 'Bertrand Meyer', anio: '1988',
    nota: 'Apareció en su libro <b>Object-Oriented Software Construction</b>, donde se extendía usando herencia. En 1996 <b>Robert C. Martin</b> lo reformuló con interfaces y polimorfismo, que es la versión que se usa hoy.',
  },
  'solid:lsp': {
    verbo: 'Formulado por', nombres: 'Barbara Liskov', anio: '1987',
    nota: 'Lo presentó en su conferencia <i>Data Abstraction and Hierarchy</i>. En 1994 lo definió con precisión junto con <b>Jeannette Wing</b> en <i>A Behavioral Notion of Subtyping</i>.',
  },
  'solid:isp': {
    verbo: 'Formulado por', nombres: 'Robert C. Martin', anio: '1996',
    nota: 'Nació de un trabajo de consultoría en <b>Xerox</b>: el software de sus impresoras tenía una clase enorme que cada parte del sistema usaba solo en un pedazo, y cualquier cambio obligaba a recompilarlo todo.',
  },
  'solid:dip': {
    verbo: 'Formulado por', nombres: 'Robert C. Martin', anio: '1996',
    nota: 'Lo publicó en un artículo de la revista <b>C++ Report</b>, la misma donde presentó varios de los principios que después formaron SOLID.',
  },

  // Principios · Principios de diseño
  'diseno:encapsular': {
    verbo: 'Formulado por', nombres: 'Gang of Four', anio: '1994',
    nota: 'La frase viene del libro <b>Design Patterns</b>. La idea de fondo es más antigua: el <b>ocultamiento de información</b> de David Parnas (1972).',
  },
  'diseno:interfaces': {
    verbo: 'Formulado por', nombres: 'Gang of Four', anio: '1994',
    nota: 'Es uno de los dos principios que el libro <b>Design Patterns</b> presenta al comienzo como base de todos sus patrones: <i>"Program to an interface, not an implementation"</i>.',
  },
  'diseno:composicion': {
    verbo: 'Formulado por', nombres: 'Gang of Four', anio: '1994',
    nota: 'Es el segundo principio base del libro <b>Design Patterns</b>: <i>"Favor object composition over class inheritance"</i>.',
  },
  'diseno:acoplamiento': {
    verbo: 'Idea de', nombres: 'Larry Constantine', anio: '1974',
    nota: 'Con Wayne Stevens y Glenford Myers publicó <b>Structured Design</b>, donde definió el <b>acoplamiento</b> y la <b>cohesión</b> como medidas de la calidad de un diseño.',
  },
  'diseno:demeter': {
    verbo: 'Formulado por', nombres: 'Ian Holland', anio: '1987',
    nota: 'Surgió en el <b>proyecto Demeter</b> de la Universidad Northeastern, que dirigía Karl Lieberherr. Por eso se conoce también como la <b>Ley de Demeter</b>.',
  },
};
