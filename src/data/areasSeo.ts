/**
 * Lo que cada área necesita para que la encuentren en un buscador: el título
 * con la búsqueda y las ciudades, a quién acompaña y las preguntas frecuentes.
 * Es el método del sitio de referencia (una página por búsqueda, con ciudad,
 * plantilla fija y preguntas).
 *
 * BORRADOR DE AXENOR. Todo lo de este archivo es información jurídica general
 * y la debe revisar un socio de la firma antes de conectar el dominio: ver
 * docs/REVISION-LEGAL.md. No trae cifras, plazos ni honorarios a propósito.
 */
export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export interface AreaSeo {
  /** Cómo lo busca la gente. Va en el título de la pestaña y sobre el nombre del área. */
  busqueda: string;
  descripcion: string;
  paraQuien: string[];
  preguntas: Pregunta[];
}

/** Aviso que acompaña toda pregunta frecuente y toda página de situación. */
export const AVISO_LEGAL = 'Esta información es general y no reemplaza la asesoría de un abogado sobre su caso.';

export const AREA_SEO: Record<string, AreaSeo> = {
  penal: {
    busqueda: 'Abogados penalistas en Bogotá y Neiva',
    descripcion:
      'Abogados penalistas en Bogotá y Neiva: defensa técnica y representación de víctimas, desde la denuncia o la primera citación hasta el final del proceso. Atención directa de los socios.',
    paraQuien: [
      'Personas citadas por la Fiscalía o vinculadas a una investigación.',
      'Víctimas de un delito que quieren denunciar y ser representadas en el proceso.',
      'Empresas y directivos que enfrentan una investigación penal.',
    ],
    preguntas: [
      {
        pregunta: '¿Qué debo hacer si recibo una citación de la Fiscalía?',
        respuesta:
          'Revise quién lo cita, en qué calidad y para qué diligencia, y asista acompañado de un abogado. Lo que usted diga en esa diligencia queda en la investigación, por eso conviene consultar antes de presentarse.',
      },
      {
        pregunta: '¿Puedo tener abogado si soy la víctima?',
        respuesta: 'Sí. La víctima puede participar en el proceso penal con un abogado que la represente, pida pruebas y reclame la reparación del daño.',
      },
      {
        pregunta: '¿Qué es una medida de aseguramiento?',
        respuesta:
          'Es una decisión de un juez que restringe la libertad u otros derechos de la persona investigada mientras avanza el proceso. La más conocida es la detención preventiva, pero existen otras que no implican privación de la libertad.',
      },
      {
        pregunta: '¿Qué diferencia hay entre una denuncia y una querella?',
        respuesta:
          'Las dos ponen un hecho en conocimiento de las autoridades. La querella se exige en ciertos delitos que solo se investigan si la persona afectada lo pide, y tiene un término para presentarse.',
      },
      {
        pregunta: '¿Tengo que declarar si me citan?',
        respuesta: 'Usted tiene derecho a guardar silencio y a no declarar contra sí mismo. Si le conviene declarar, y en qué momento, es una decisión de estrategia que debe tomarse con su abogado antes de la diligencia.',
      },
      {
        pregunta: '¿Se puede llegar a un acuerdo con la Fiscalía?',
        respuesta: 'La ley contempla figuras como los preacuerdos y el principio de oportunidad. Si convienen o no depende de las pruebas y de las consecuencias de cada opción, y por eso se evalúan con el abogado antes de aceptar cualquier cargo.',
      },
    ],
  },
  'administrativo-y-contratacion-estatal': {
    busqueda: 'Abogados en derecho administrativo y contratación estatal',
    descripcion:
      'Abogados en derecho administrativo y contratación estatal en Bogotá y Neiva: licitaciones, controversias contractuales, reparación directa, nulidad y restablecimiento y procesos sancionatorios.',
    paraQuien: [
      'Empresas que participan en licitaciones o ejecutan contratos con el Estado.',
      'Personas o empresas sancionadas por una entidad pública.',
      'Quienes sufrieron un daño causado por una entidad del Estado.',
    ],
    preguntas: [
      {
        pregunta: '¿Qué es un derecho de petición?',
        respuesta: 'Es la solicitud respetuosa que cualquier persona puede presentar ante una autoridad. La entidad está obligada a responder de fondo dentro del término que fija la ley.',
      },
      {
        pregunta: '¿Qué es la nulidad y restablecimiento del derecho?',
        respuesta:
          'Es la demanda con la que se pide a un juez anular un acto administrativo que afecta a una persona y reparar el daño que causó. Tiene un plazo para presentarse, por eso conviene consultar apenas se notifica el acto.',
      },
      {
        pregunta: '¿Qué es la reparación directa?',
        respuesta: 'Es la demanda con la que se reclama al Estado la indemnización de un daño causado por sus actuaciones u omisiones. También tiene un plazo para presentarse.',
      },
      {
        pregunta: '¿Puedo reclamar si una entidad no me paga un contrato?',
        respuesta: 'Sí. Las diferencias que nacen de un contrato estatal se pueden reclamar ante la entidad y, si no hay acuerdo, ante un juez o un tribunal de arbitramento, según lo pactado.',
      },
      {
        pregunta: '¿Qué pasa si la entidad no responde mi petición?',
        respuesta: 'El silencio de la entidad tiene efectos que la ley define. Según el caso, usted puede insistir, acudir a una acción de tutela para que le respondan o demandar. Cuál conviene depende de lo que pidió.',
      },
      {
        pregunta: '¿Tengo que conciliar antes de demandar al Estado?',
        respuesta: 'En muchos casos sí. La ley exige intentar una conciliación ante la Procuraduría antes de presentar ciertas demandas contra entidades públicas. Si es obligatoria en su caso depende del tipo de reclamo.',
      },
    ],
  },
  comercial: {
    busqueda: 'Abogados de derecho comercial en Bogotá y Neiva',
    descripcion:
      'Abogados de derecho comercial en Bogotá y Neiva: constitución de sociedades, acuerdos de accionistas, contratos, cobro de cartera y conflictos entre socios. Atención directa de los socios.',
    paraQuien: [
      'Emprendedores que van a constituir una sociedad o a recibir un socio.',
      'Empresas que necesitan redactar, revisar o hacer cumplir un contrato.',
      'Socios que tienen una diferencia y quieren resolverla sin frenar el negocio.',
    ],
    preguntas: [
      {
        pregunta: '¿Qué es una sociedad por acciones simplificada?',
        respuesta:
          'Es un tipo de sociedad muy usado en Colombia para crear empresa. Puede constituirse con una o varias personas y permite pactar con libertad las reglas de administración en sus estatutos.',
      },
      {
        pregunta: '¿Para qué sirve un acuerdo de accionistas?',
        respuesta: 'Para dejar por escrito cómo se toman las decisiones, cómo entra o sale un socio y qué pasa si hay desacuerdo. Evita que esas reglas se discutan cuando ya existe el conflicto.',
      },
      {
        pregunta: '¿Qué es un título valor?',
        respuesta: 'Es un documento, como un pagaré, una letra de cambio o una factura, que incorpora un derecho de crédito y permite cobrarlo ante un juez si no se paga.',
      },
      {
        pregunta: '¿Conviene revisar un contrato antes de firmarlo?',
        respuesta: 'Sí. Antes de la firma se pueden negociar las cláusulas. Después, lo pactado obliga a las partes y corregirlo depende de que la otra parte acepte.',
      },
      {
        pregunta: '¿Qué hago si mi socio toma decisiones sin consultarme?',
        respuesta: 'Revise primero los estatutos y el acuerdo de accionistas, porque ahí está quién puede decidir qué. Si su socio se excedió, existen mecanismos para impugnar la decisión y para exigir cuentas, y tienen un término. Consulte pronto.',
      },
      {
        pregunta: '¿Mi empresa responde ante un consumidor aunque el contrato diga otra cosa?',
        respuesta: 'Sí. Las normas de protección al consumidor fijan garantías y deberes de información que no se pueden eliminar por contrato. Conviene revisar sus términos y condiciones a la luz de esas normas.',
      },
    ],
  },
  familia: {
    busqueda: 'Abogados de familia en Bogotá y Neiva',
    descripcion:
      'Abogados de familia en Bogotá y Neiva: divorcios, custodia, alimentos y visitas, unión marital de hecho, liquidación de sociedad conyugal y sucesiones. Atención con reserva.',
    paraQuien: [
      'Parejas que van a divorciarse o a separarse y deben decidir sobre hijos y bienes.',
      'Padres y madres que necesitan fijar o modificar alimentos, custodia o visitas.',
      'Familias que deben tramitar una sucesión.',
    ],
    preguntas: [
      {
        pregunta: '¿Cómo se tramita un divorcio?',
        respuesta: 'Cuando los cónyuges están de acuerdo, el divorcio puede tramitarse ante notaría con un abogado. Cuando no hay acuerdo, se tramita ante un juez de familia.',
      },
      {
        pregunta: '¿Qué es la cuota alimentaria?',
        respuesta:
          'Es la suma con la que una persona contribuye al sostenimiento de quien tiene derecho a alimentos, por lo general los hijos. Puede fijarse por acuerdo o por decisión de una autoridad.',
      },
      {
        pregunta: '¿Qué es la unión marital de hecho?',
        respuesta: 'Es la convivencia permanente de una pareja que no está casada. Cuando cumple los requisitos de la ley puede declararse y produce efectos sobre los bienes de la pareja.',
      },
      {
        pregunta: '¿Qué es una sucesión?',
        respuesta:
          'Es el trámite por el cual los bienes y las deudas de una persona fallecida pasan a sus herederos. Puede hacerse ante notaría si todos están de acuerdo, o ante un juez si no lo están.',
      },
      {
        pregunta: '¿Qué es la adjudicación de apoyos?',
        respuesta: 'Es el proceso por el cual un juez designa a una o varias personas para apoyar a un adulto con discapacidad en la toma de ciertas decisiones, respetando su voluntad. Reemplazó a la antigua interdicción.',
      },
      {
        pregunta: '¿Se puede cambiar la cuota de alimentos o el régimen de visitas?',
        respuesta: 'Sí. Lo acordado o lo decidido se puede revisar cuando cambian las circunstancias, por ejemplo los ingresos de quien paga o las necesidades de los hijos.',
      },
    ],
  },
  'laboral-y-seguridad-social': {
    busqueda: 'Abogados laborales en Bogotá y Neiva',
    descripcion:
      'Abogados laborales en Bogotá y Neiva para trabajadores y empleadores: contratos, despidos e indemnizaciones, salarios y prestaciones, pensiones y litigios laborales.',
    paraQuien: [
      'Trabajadores despedidos o con salarios y prestaciones pendientes.',
      'Empleadores que quieren contratar, sancionar o terminar un contrato sin exponerse a una demanda.',
      'Personas con un trámite o un reclamo de pensión.',
    ],
    preguntas: [
      {
        pregunta: '¿Qué debo hacer si me despiden?',
        respuesta: 'Pida por escrito la carta de terminación y la liquidación, conserve su contrato, sus comprobantes de pago y las comunicaciones con la empresa, y consulte antes de firmar cualquier documento.',
      },
      {
        pregunta: '¿Qué es un despido sin justa causa?',
        respuesta: 'Es la terminación del contrato por decisión del empleador sin que exista una de las causas que la ley permite. Da derecho a una indemnización.',
      },
      {
        pregunta: '¿Los derechos laborales se pueden perder por el paso del tiempo?',
        respuesta: 'Sí. Los reclamos laborales tienen un término para presentarse. Por eso conviene consultar pronto y no esperar a que el problema se resuelva solo.',
      },
      {
        pregunta: '¿La firma asesora a empleadores?',
        respuesta: 'Sí. Asesoramos a trabajadores y a empleadores. En cada caso atendemos a una sola de las partes.',
      },
      {
        pregunta: '¿Un contrato de prestación de servicios puede ser en realidad un contrato de trabajo?',
        respuesta: 'Sí. Si en la práctica hubo prestación personal del servicio, subordinación y remuneración, un juez puede declarar que existió un contrato de trabajo, con los derechos que eso trae.',
      },
      {
        pregunta: '¿Qué es el acoso laboral?',
        respuesta: 'Es una conducta persistente y demostrable que busca intimidar, humillar o perjudicar a un trabajador, o inducirlo a renunciar. La ley prevé mecanismos internos en la empresa y acciones ante las autoridades.',
      },
    ],
  },
  civil: {
    busqueda: 'Abogados civiles en Bogotá y Neiva',
    descripcion:
      'Abogados civiles en Bogotá y Neiva: contratos, responsabilidad civil, arrendamientos, cobro de obligaciones, propiedad y compraventa de inmuebles. Atención directa de los socios.',
    paraQuien: [
      'Personas que van a firmar o a hacer cumplir un contrato.',
      'Propietarios y arrendatarios con un conflicto de arrendamiento.',
      'Quienes necesitan cobrar una deuda o reclamar por un daño.',
    ],
    preguntas: [
      {
        pregunta: '¿Qué es un proceso ejecutivo?',
        respuesta: 'Es el proceso para cobrar ante un juez una obligación clara, expresa y exigible que consta en un documento, como un pagaré, una letra o un contrato.',
      },
      {
        pregunta: '¿Qué es la responsabilidad civil?',
        respuesta: 'Es la obligación de reparar el daño que una persona le causa a otra, sea por incumplir un contrato o por un hecho ajeno a cualquier contrato.',
      },
      {
        pregunta: '¿Qué debo revisar antes de comprar un inmueble?',
        respuesta: 'Como mínimo, el certificado de tradición y libertad, que muestra quién es el dueño y si el bien tiene hipotecas, embargos u otras limitaciones, y el estado de los impuestos y de la administración.',
      },
      {
        pregunta: '¿Un contrato verbal vale?',
        respuesta: 'Muchos contratos son válidos aunque no estén escritos, pero probarlos es más difícil. Algunos, como la compraventa de inmuebles, sí exigen formalidades.',
      },
      {
        pregunta: '¿Qué puedo hacer si mi arrendatario no paga?',
        respuesta: 'Lo usual es requerirlo por escrito y, si no paga, iniciar el proceso de restitución del inmueble, en el que también puede reclamarse lo adeudado. Tener el contrato escrito y los soportes facilita el trámite.',
      },
      {
        pregunta: '¿Las deudas vencen con el tiempo?',
        respuesta: 'Sí. Las obligaciones prescriben si el acreedor no las cobra dentro del término que fija la ley, que cambia según el tipo de documento. Por eso no conviene dejar pasar el tiempo.',
      },
    ],
  },
};

export const seoDeArea = (slug: string): AreaSeo | undefined => AREA_SEO[slug];
