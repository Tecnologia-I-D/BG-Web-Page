/**
 * Lo que conviene saber de cada área: panorama, temas de fondo y documentos
 * que conviene tener a la mano. Completa a areas.ts (qué atiende) y a
 * areasSeo.ts (a quién y preguntas) para que cada área responda, en una sola
 * página, lo que alguien quiere saber antes de escribir.
 *
 * BORRADOR DE AXENOR. Es información jurídica general y la debe revisar un
 * socio de la firma: ver docs/REVISION-LEGAL.md. No trae cifras, plazos ni
 * honorarios a propósito.
 */
export interface SeccionFondo {
  titulo: string;
  parrafos: string[];
  lista?: string[];
  /** Párrafos que van después de la lista. */
  cierre?: string[];
}

export interface AreaFondo {
  panorama: string[];
  secciones: SeccionFondo[];
  /** Qué conviene tener a la mano para la primera consulta. */
  documentos: string[];
  /** Errores frecuentes, dichos como lo que conviene evitar. */
  errores: string[];
}

export const AREA_FONDO: Record<string, AreaFondo> = {
  penal: {
    panorama: [
      'Un proceso penal pone en juego la libertad, el patrimonio y el buen nombre. Por eso las primeras decisiones pesan tanto: qué decir, qué entregar, a qué diligencia asistir y en qué calidad. Tomarlas con asesoría desde el comienzo amplía las opciones de defensa.',
      'La firma actúa en los dos lados del proceso. Defiende a quien es investigado o acusado, y representa a las víctimas que quieren que el delito se investigue y que el daño se repare. En ambos casos el trabajo empieza por entender los hechos y revisar las pruebas antes de fijar una estrategia.',
    ],
    secciones: [
      {
        titulo: 'Las etapas de un proceso penal',
        parrafos: ['En Colombia el proceso penal avanza por etapas, y en cada una se decide algo distinto:'],
        lista: [
          'Indagación: la Fiscalía recoge información para establecer si hubo un delito y quién pudo cometerlo.',
          'Imputación: la Fiscalía le comunica a la persona, ante un juez, los hechos por los que la investiga. Desde ese momento es parte formal del proceso.',
          'Acusación y preparación del juicio: se definen los cargos y las pruebas que cada parte va a presentar.',
          'Juicio oral: las pruebas se practican ante el juez, que decide si la persona es responsable.',
          'Ejecución: si hay condena, un juez vigila el cumplimiento de la pena y resuelve las solicitudes del condenado.',
        ],
      },
      {
        titulo: 'Sus derechos si lo investigan',
        parrafos: ['La Constitución y la ley protegen a toda persona investigada. Entre otros derechos, usted puede:'],
        lista: [
          'Guardar silencio y no declarar contra usted mismo ni contra sus familiares cercanos.',
          'Contar con un abogado desde el primer momento.',
          'Conocer los hechos por los que lo investigan.',
          'Ser tratado como inocente mientras no exista una condena en firme.',
        ],
        cierre: [
          'Estos derechos se ejercen mejor con asesoría. Una declaración dada sin preparación puede comprometer la defensa, aunque usted no haya hecho nada.',
        ],
      },
      {
        titulo: 'Si usted es la víctima',
        parrafos: [
          'La víctima no es un espectador del proceso. Puede denunciar, aportar información, pedir medidas de protección, ser escuchada en las decisiones que la afectan y reclamar la reparación del daño.',
          'En algunos delitos la investigación solo empieza si la persona afectada presenta una querella, y antes de seguir es necesario intentar una conciliación. Un abogado le indica cuál es el camino en su caso y lo representa en cada audiencia.',
        ],
      },
    ],
    documentos: [
      'La citación, la notificación o la copia de la denuncia.',
      'Documentos, mensajes, fotos o videos relacionados con los hechos.',
      'Nombres y datos de quienes presenciaron lo ocurrido.',
      'Cualquier actuación previa: conciliaciones, comparendos o decisiones de otras autoridades.',
    ],
    errores: [
      'Asistir a una diligencia sin abogado porque cree que no tiene nada que ocultar.',
      'Hablar del caso con la otra parte o con terceros.',
      'Borrar mensajes, archivos o publicaciones relacionados con los hechos.',
      'Dejar pasar una citación sin responder ni pedir que se reprograme.',
    ],
  },
  'administrativo-y-contratacion-estatal': {
    panorama: [
      'Tratar con el Estado tiene reglas propias. Las entidades deciden por medio de actos que se presumen legales, los términos para reclamar son cortos y casi todo debe constar por escrito. Quien conoce esas reglas reclama a tiempo y por la vía correcta.',
      'Acompañamos a personas y empresas en tres frentes: cuando una entidad toma una decisión que las afecta, cuando el Estado les causa un daño y cuando contratan con él, desde la preparación de la oferta hasta la liquidación del contrato.',
    ],
    secciones: [
      {
        titulo: 'Cuando la decisión viene de una entidad',
        parrafos: ['Una multa, una sanción o la negación de un permiso son actos administrativos. Contra ellos suele haber dos caminos, uno después del otro:'],
        lista: [
          'Ante la misma entidad: los recursos que la ley permite, dentro del término que indica la notificación.',
          'Ante los jueces administrativos: una demanda para que se anule la decisión y se repare el perjuicio.',
        ],
        cierre: [
          'Antes de demandar, en muchos casos es obligatorio intentar una conciliación ante la Procuraduría.',
          'Todas estas acciones tienen un término. Si se deja vencer, se pierde la posibilidad de reclamar.',
        ],
      },
      {
        titulo: 'Si el Estado le causó un daño',
        parrafos: [
          'Cuando una entidad causa un daño por lo que hizo o por lo que dejó de hacer, la persona afectada puede pedir que se lo repare. Eso incluye, por ejemplo, los daños por obras públicas, por la prestación de un servicio o por la actuación de sus agentes.',
          'Lo determinante es probar tres cosas: el daño, el hecho de la entidad y la relación entre ambos. Por eso conviene reunir las pruebas desde el primer día.',
        ],
      },
      {
        titulo: 'Si usted contrata con el Estado',
        parrafos: ['Un contrato estatal se cuida en cada etapa:'],
        lista: [
          'Antes de presentarse: revisar el pliego, formular observaciones y verificar que cumple los requisitos habilitantes.',
          'Durante la selección: responder los requerimientos y controvertir la evaluación si tiene errores.',
          'En la ejecución: documentar cada hecho que afecte el plazo o el costo y pedir a tiempo los ajustes.',
          'Ante un presunto incumplimiento: ejercer la defensa en el procedimiento sancionatorio, donde se discuten las multas y otras consecuencias.',
          'Al terminar: revisar la liquidación antes de firmarla y dejar las salvedades por escrito.',
        ],
      },
    ],
    documentos: [
      'El acto, la resolución o el oficio, con la constancia de la fecha en que se lo notificaron.',
      'Las peticiones y los recursos que ya presentó, y las respuestas recibidas.',
      'El contrato, el pliego, las actas y la correspondencia, si se trata de contratación.',
      'Las pruebas del perjuicio: facturas, certificados y dictámenes.',
    ],
    errores: [
      'Dejar vencer el término de los recursos mientras espera una respuesta informal.',
      'Presentar un derecho de petición cuando lo que procede es un recurso.',
      'No guardar la constancia de la notificación.',
      'Firmar un acta de liquidación sin dejar las salvedades por escrito.',
    ],
  },
  comercial: {
    panorama: [
      'En una empresa, el derecho bien usado es prevención. Unos estatutos pensados para sus socios, contratos que se puedan hacer cumplir y una cartera con soportes evitan la mayoría de los pleitos, y dejan mejor parada a la empresa cuando el pleito es inevitable.',
      'Acompañamos a emprendedores, sociedades y empresarios en el día a día del negocio y en sus momentos críticos: la entrada de un socio, una negociación importante, un cliente que no paga o una diferencia entre quienes dirigen la compañía.',
    ],
    secciones: [
      {
        titulo: 'Antes de asociarse',
        parrafos: ['La mayoría de los conflictos entre socios nace de lo que no se habló al comienzo. Antes de constituir la sociedad o de recibir un socio conviene dejar resuelto:'],
        lista: [
          'Qué aporta cada uno y qué recibe a cambio.',
          'Quién administra y qué decisiones necesitan el voto de todos.',
          'Cómo se reparten las utilidades y cuándo.',
          'Qué pasa si un socio quiere salir, fallece o deja de trabajar en la empresa.',
          'Cómo se resuelven los desacuerdos sin paralizar el negocio.',
        ],
        cierre: [
          'Esas reglas van en los estatutos y en el acuerdo de accionistas. Escribirlas cuando hay confianza es más fácil que negociarlas en medio del conflicto.',
        ],
      },
      {
        titulo: 'Contratos que se pueden hacer cumplir',
        parrafos: [
          'Un contrato sirve en la medida en que se pueda exigir. Al redactarlo o revisarlo miramos que quede claro qué se entrega, cuándo y con qué calidad, cuánto se paga y cómo, qué pasa si una parte incumple, cómo termina y dónde se resuelven las diferencias.',
          'También revisamos quién firma. Un contrato firmado por quien no tiene facultades para obligar a la empresa es un problema desde el primer día.',
          'En los contratos con proveedores o clientes del exterior conviene definir, además, la ley aplicable, la moneda y el lugar donde se resolverán las controversias.',
        ],
      },
      {
        titulo: 'Cobrar sin perder al cliente',
        parrafos: [
          'El cobro empieza mucho antes de la demanda. Una cartera sana depende de tener los soportes en orden: la oferta aceptada, la orden de compra, la factura bien expedida, la constancia de entrega y el título que respalda la deuda.',
          'Con eso el cobro puede escalar por pasos: recordatorio, requerimiento formal, acuerdo de pago y, si no hay respuesta, el proceso ante un juez. Los títulos valores tienen un término para cobrarse por esa vía, por eso no conviene dejar envejecer la cartera.',
        ],
      },
    ],
    documentos: [
      'El certificado de existencia y representación legal.',
      'Los estatutos y los acuerdos entre socios, si existen.',
      'El contrato, las órdenes de compra y las facturas.',
      'La correspondencia con la otra parte.',
      'Los soportes de entrega y de pago.',
    ],
    errores: [
      'Constituir la sociedad con estatutos de plantilla, sin hablar de salidas ni de desacuerdos.',
      'Empezar a ejecutar un negocio importante sin contrato firmado.',
      'Mezclar el patrimonio personal con el de la empresa.',
      'Entregar mercancía o prestar servicios sin un documento que permita cobrar.',
      'Dejar pasar meses antes de requerir formalmente a un deudor.',
    ],
  },
  familia: {
    panorama: [
      'Los asuntos de familia mezclan decisiones jurídicas con momentos difíciles. Nuestra tarea es que usted entienda sus opciones, que los acuerdos queden bien hechos y que, si no hay acuerdo, su posición esté bien defendida ante la autoridad.',
      'Procuramos primero la salida concertada, porque suele ser más rápida y cuida mejor las relaciones, sobre todo cuando hay hijos. Cuando no es posible, llevamos el proceso con la reserva que estos temas exigen.',
    ],
    secciones: [
      {
        titulo: 'Cuando hay hijos',
        parrafos: ['En una separación, lo primero que se organiza es lo que afecta a los hijos. Son tres temas distintos, y los tres pueden acordarse o, si no hay acuerdo, decidirlos una autoridad:'],
        lista: [
          'Custodia: con quién viven y quién responde por su cuidado diario.',
          'Visitas: cómo se mantiene la relación con el padre o la madre con quien no viven.',
          'Alimentos: cómo aporta cada uno a su sostenimiento, que incluye vivienda, comida, educación, salud y recreación.',
        ],
        cierre: [
          'Lo acordado se puede modificar cuando cambian las circunstancias de los padres o las necesidades de los hijos.',
          'Estos acuerdos pueden hacerse constar ante un centro de conciliación, una comisaría de familia, el defensor de familia o un juez. Cuál conviene depende de si hay acuerdo y de lo que se quiera dejar resuelto.',
        ],
      },
      {
        titulo: 'Cuando hay bienes',
        parrafos: [
          'Con el matrimonio nace, salvo que se pacte otra cosa, una sociedad conyugal: un patrimonio común que se liquida cuando el matrimonio termina. Algo similar ocurre con la sociedad patrimonial en la unión marital de hecho.',
          'Liquidar es hacer el inventario de bienes y deudas, establecer qué es de cada uno y qué es común, y repartir. Hacerlo bien evita que queden bienes en común durante años o deudas que nadie reconoce.',
          'Las capitulaciones permiten pactar, antes del matrimonio, qué bienes entran a esa sociedad y cuáles no.',
        ],
      },
      {
        titulo: 'Cuando alguien fallece',
        parrafos: [
          'La sucesión es el trámite para pasar los bienes y las deudas de quien falleció a sus herederos. Empieza por establecer si dejó testamento, quiénes son los herederos y qué bienes y deudas hay.',
          'Si todos los interesados están de acuerdo, puede hacerse ante notaría con un abogado. Si hay desacuerdo, la decide un juez. Mientras no se haga, los bienes siguen a nombre de la persona fallecida y no se pueden vender con normalidad.',
          'Conviene además revisar si la persona tenía seguros, cuentas, pensión o deudas, porque no todo entra a la sucesión ni se reclama de la misma manera.',
        ],
      },
    ],
    documentos: [
      'Los registros civiles de matrimonio y de nacimiento de los hijos.',
      'Los documentos de los bienes: certificados de tradición, tarjetas de propiedad y extractos.',
      'Los soportes de los gastos de los hijos.',
      'Acuerdos o actas de conciliación anteriores.',
      'El registro civil de defunción y el testamento, si se trata de una sucesión.',
    ],
    errores: [
      'Firmar un acuerdo de alimentos o de bienes sin entender sus consecuencias a largo plazo.',
      'Dejar los acuerdos sobre los hijos solo de palabra.',
      'Poner a los hijos en medio del conflicto.',
      'Vender o traspasar bienes antes de liquidar la sociedad conyugal.',
      'Aplazar durante años la sucesión de un familiar. Cada heredero que fallece la complica.',
    ],
  },
  'laboral-y-seguridad-social': {
    panorama: [
      'La relación de trabajo está llena de derechos y obligaciones que la ley fija de forma detallada, y que no se pueden desconocer por contrato. Conocerlos a tiempo le sirve tanto al trabajador que reclama como al empleador que quiere hacer las cosas bien.',
      'Asesoramos a las dos partes, nunca en el mismo caso. A los trabajadores, para reclamar lo que se les debe. A los empleadores, para contratar, sancionar y terminar contratos sin exponerse a una condena.',
    ],
    secciones: [
      {
        titulo: 'Si usted es trabajador',
        parrafos: [
          'Cuando termina un contrato, la empresa debe pagar la liquidación: salarios pendientes, prestaciones sociales y vacaciones. Según la causa de la terminación puede haber, además, una indemnización. Antes de firmar un paz y salvo o un acuerdo, revise que las cuentas estén completas.',
          'También puede reclamar si lo vincularon con un contrato de prestación de servicios pero en la práctica cumplía horario y recibía órdenes. Lo que cuenta es cómo se desarrolló el trabajo, más que el nombre del contrato.',
          'Si todavía trabaja en la empresa y el problema es de acoso, de salarios atrasados o de cambios en sus condiciones, hay caminos que no pasan por renunciar. Antes de tomar esa decisión conviene revisar las opciones, porque la forma en que termina el contrato cambia lo que usted puede reclamar.',
        ],
      },
      {
        titulo: 'Si usted es empleador',
        parrafos: ['La mayoría de las demandas laborales se previenen con procedimientos bien llevados:'],
        lista: [
          'Contratos escritos que correspondan a la realidad del cargo.',
          'Un reglamento y un procedimiento disciplinario que respeten el derecho de defensa del trabajador.',
          'Soportes de pago de salarios, prestaciones y aportes a la seguridad social.',
          'Terminaciones documentadas, con la causa clara y la liquidación a tiempo.',
          'Jornadas, horas extras y descansos registrados, porque en un proceso le corresponde al empleador demostrar lo que pagó.',
          'Cuidado especial con los trabajadores que tienen protección reforzada, como quienes están en embarazo o en una condición de salud delicada. Su desvinculación exige requisitos adicionales.',
        ],
      },
      {
        titulo: 'Pensiones y seguridad social',
        parrafos: [
          'Los trámites de pensión suelen enredarse por la historia laboral: semanas que no aparecen, empleadores que no cotizaron o datos mal registrados. Revisarla y corregirla a tiempo evita que la pensión se niegue o se liquide por menos.',
          'También acompañamos reclamos por pensión de invalidez o de sobrevivientes, la calificación de la pérdida de capacidad laboral y las controversias con fondos de pensiones, EPS y ARL.',
          'Si está próximo a pensionarse, conviene revisar con tiempo en qué régimen está y cuántas semanas tiene, porque algunas decisiones solo pueden tomarse antes de cierta edad.',
        ],
      },
    ],
    documentos: [
      'El contrato y sus modificaciones.',
      'Los comprobantes de pago y las certificaciones laborales.',
      'La carta de terminación y la liquidación.',
      'La historia laboral de pensiones.',
      'Correos, mensajes y llamados de atención.',
    ],
    errores: [
      'Renunciar por presión sin dejar constancia de los motivos.',
      'Firmar un acuerdo de terminación el mismo día en que se lo presentan.',
      'No reclamar por escrito lo que se le debe.',
      'Como empleador, despedir sin revisar si el trabajador tiene alguna protección especial.',
      'Como empleador, pagar parte del salario por fuera de la nómina.',
    ],
  },
  civil: {
    panorama: [
      'El derecho civil está en lo cotidiano: comprar una casa, arrendar un local, prestar dinero, reparar un daño. Son actos comunes en los que un documento mal hecho o un plazo vencido cuestan caro.',
      'Trabajamos antes del conflicto, revisando y redactando lo que usted va a firmar, y dentro del proceso, cuando hay que cobrar, reclamar o defenderse ante un juez.',
    ],
    secciones: [
      {
        titulo: 'Antes de firmar',
        parrafos: ['Buena parte de los pleitos civiles empieza con un documento que nadie revisó. Antes de firmar un contrato, una promesa de compraventa o un pagaré conviene verificar:'],
        lista: [
          'Quién firma y si tiene facultades para hacerlo.',
          'A qué se obliga cada parte, en qué plazo y con qué consecuencias si no cumple.',
          'Qué garantías respaldan la obligación.',
          'El estado jurídico del bien, si se trata de un inmueble o de un vehículo.',
          'Cómo y dónde se resolverán las diferencias.',
          'Qué pasa con el dinero que entrega como anticipo o como arras si el negocio no se cierra.',
          'Si lo que firma lo compromete solo a usted o también a su cónyuge, a un codeudor o a su empresa.',
        ],
      },
      {
        titulo: 'Cuando le deben',
        parrafos: [
          'Para cobrar ante un juez hace falta un documento que pruebe la deuda de forma clara. Con él puede iniciarse un proceso ejecutivo y pedir desde el comienzo medidas como el embargo de bienes del deudor, para asegurar el pago.',
          'Si no existe ese documento, el camino es otro: primero hay que demostrar que la obligación existe. En ambos casos el tiempo importa, porque las obligaciones prescriben.',
          'Antes de demandar suele convenir un requerimiento escrito y, en muchos asuntos, una audiencia de conciliación, que en ciertos casos es obligatoria. Un acuerdo bien redactado en esa etapa obliga a las partes y puede hacerse cumplir ante un juez.',
        ],
      },
      {
        titulo: 'Si sufrió un daño',
        parrafos: [
          'Quien causa un daño a otro debe repararlo. Para reclamar hay que demostrar el daño, la conducta de quien lo causó y la relación entre ambos.',
          'Reúna desde el primer momento las pruebas: fotos, facturas, historias clínicas, testigos y cualquier comunicación con el responsable o con su aseguradora.',
        ],
      },
      {
        titulo: 'Arrendamientos y bienes',
        parrafos: [
          'En un arrendamiento, el contrato escrito y el inventario de entrega resuelven la mayoría de las discusiones: el valor y el incremento del canon, las reparaciones, los servicios y las condiciones de devolución. Cuando el arrendatario deja de pagar, o el contrato termina y el inmueble no se entrega, existe un proceso para pedir la restitución.',
          'En los conflictos sobre propiedad y posesión, lo primero es establecer qué dicen los títulos y el folio de matrícula, y quién tiene de hecho el bien.',
        ],
      },
    ],
    documentos: [
      'El contrato, la promesa o el título de la deuda.',
      'Los soportes de pago.',
      'El certificado de tradición y libertad, si hay un inmueble.',
      'Las comunicaciones con la otra parte.',
      'Fotos, inventarios y actas de entrega.',
    ],
    errores: [
      'Firmar una promesa de compraventa sin estudiar los títulos del inmueble.',
      'Prestar dinero sin un documento firmado.',
      'Entregar un inmueble en arriendo sin contrato escrito ni inventario.',
      'Aceptar acuerdos de pago solo de palabra.',
      'Dejar pasar el tiempo hasta que la deuda prescribe.',
    ],
  },
};

export const fondoDeArea = (slug: string): AreaFondo | undefined => AREA_FONDO[slug];
