/**
 * Páginas por situación: dichas como las dice quien busca un abogado, y cada
 * una lleva al área que la atiende. Es el método del sitio de referencia, que
 * tiene páginas por problema además de las páginas por servicio.
 *
 * BORRADOR DE AXENOR. Es información jurídica general y la debe revisar un
 * socio de la firma antes de conectar el dominio: ver docs/REVISION-LEGAL.md.
 * No trae cifras, plazos ni honorarios a propósito.
 */
import type { GrabadoId } from '../components/ui/Grabado';
import type { Pregunta } from './areasSeo';

export interface Situacion {
  slug: string;
  /** Nombre corto, para listas y migas. */
  nombre: string;
  /** Título de la página, en forma de pregunta. */
  titulo: string;
  metaTitle: string;
  descripcion: string;
  intro: string;
  /** Qué conviene hacer primero. */
  pasos: string[];
  /** Qué conviene no hacer. */
  evite: string[];
  /** slug de las áreas que atienden la situación; la primera es la principal. */
  areas: string[];
  grabado: GrabadoId;
  preguntas: Pregunta[];
}

export const SITUACIONES: Situacion[] = [
  {
    slug: 'citacion-de-la-fiscalia',
    nombre: 'Me llegó una citación de la Fiscalía',
    titulo: '¿Le llegó una citación de la Fiscalía?',
    metaTitle: '¿Le llegó una citación de la Fiscalía? Qué hacer',
    descripcion: 'Qué significa una citación de la Fiscalía, qué revisar antes de presentarse y por qué conviene ir con un abogado penalista. Atención en Bogotá, Neiva y toda Colombia.',
    intro: 'Una citación no significa que usted esté acusado. Puede ser llamado como testigo, como denunciante o como persona investigada, y lo que corresponde hacer cambia en cada caso.',
    pasos: [
      'Lea la citación completa: quién lo cita, para qué diligencia, en qué fecha y en qué calidad.',
      'Guarde el documento y el sobre o el mensaje con el que llegó.',
      'Reúna los documentos que tengan relación con los hechos.',
      'Consulte con un abogado antes de presentarse, para saber qué le pueden preguntar y cuáles son sus derechos.',
    ],
    evite: [
      'No asistir sin avisar ni pedir que se reprograme la diligencia.',
      'Hablar del caso con otras personas involucradas.',
      'Entregar documentos o equipos sin saber para qué se los piden.',
    ],
    areas: ['penal'],
    grabado: 'mazo',
    preguntas: [
      { pregunta: '¿Puedo ir sin abogado?', respuesta: 'Depende de la calidad en la que lo citen. Si usted es la persona investigada, tiene derecho a estar asistido por un abogado y a guardar silencio.' },
      { pregunta: '¿Qué pasa si no puedo asistir en la fecha señalada?', respuesta: 'Debe informarlo y justificarlo ante el despacho que lo citó, antes de la fecha, y pedir una nueva.' },
    ],
  },
  {
    slug: 'me-despidieron',
    nombre: 'Me despidieron',
    titulo: '¿Lo despidieron o le terminaron el contrato?',
    metaTitle: '¿Lo despidieron? Qué hacer y qué puede reclamar',
    descripcion: 'Qué documentos pedir y guardar cuando termina un contrato de trabajo, qué revisar en la liquidación y cuándo consultar a un abogado laboral. Bogotá, Neiva y toda Colombia.',
    intro: 'Cuando un contrato de trabajo termina, la empresa debe pagar una liquidación y, según la causa, puede deber además una indemnización. Lo que usted firme en esos días pesa después.',
    pasos: [
      'Pida por escrito la carta de terminación, con la causa que invoca la empresa.',
      'Pida la liquidación detallada y revísela antes de firmar que la recibió conforme.',
      'Conserve el contrato, los comprobantes de pago, las afiliaciones y las comunicaciones con la empresa.',
      'Consulte pronto: los reclamos laborales tienen un término para presentarse.',
    ],
    evite: [
      'Firmar un acuerdo o un paz y salvo sin haberlo leído y entendido.',
      'Devolver equipos o documentos sin dejar constancia.',
      'Dejar pasar el tiempo esperando una respuesta que no llega.',
    ],
    areas: ['laboral-y-seguridad-social'],
    grabado: 'libros',
    preguntas: [
      { pregunta: '¿Siempre hay derecho a indemnización?', respuesta: 'No. Depende de la causa de la terminación y del tipo de contrato. La liquidación de salarios y prestaciones sí se debe en todos los casos.' },
      { pregunta: '¿Qué pasa si no me han pagado la liquidación?', respuesta: 'Puede reclamarla a la empresa y, si no hay pago, ante un juez laboral. La demora injustificada puede generar una sanción a cargo del empleador.' },
    ],
  },
  {
    slug: 'divorcio-o-separacion',
    nombre: 'Me voy a divorciar o a separar',
    titulo: '¿Está pensando en divorciarse o en separarse?',
    metaTitle: 'Divorcio o separación: por dónde empezar',
    descripcion: 'Qué se decide en un divorcio o una separación, cuándo se tramita en notaría y cuándo ante un juez, y qué documentos reunir. Abogados de familia en Bogotá y Neiva.',
    intro: 'Un divorcio o una separación no es solo terminar el vínculo. También hay que decidir sobre los hijos, si los hay, y sobre los bienes que la pareja adquirió.',
    pasos: [
      'Identifique en qué están de acuerdo y en qué no: de eso depende el camino.',
      'Reúna los registros civiles de matrimonio y de nacimiento de los hijos.',
      'Haga una lista de los bienes y de las deudas de la pareja.',
      'Piense en una propuesta sobre custodia, visitas y alimentos, si hay hijos menores.',
    ],
    evite: [
      'Vender, traspasar o esconder bienes mientras se define la separación.',
      'Usar a los hijos como parte de la negociación.',
      'Firmar acuerdos privados sin asesoría: algunos no tienen efecto ante las autoridades.',
    ],
    areas: ['familia'],
    grabado: 'arbol',
    preguntas: [
      { pregunta: '¿Se puede tramitar el divorcio en una notaría?', respuesta: 'Sí, cuando los dos cónyuges están de acuerdo en divorciarse y en lo que se decide sobre hijos y bienes. Se hace por medio de abogado.' },
      { pregunta: '¿Qué pasa con los bienes?', respuesta: 'Los bienes de la sociedad conyugal se reparten en un trámite de liquidación, que puede hacerse junto con el divorcio o después.' },
    ],
  },
  {
    slug: 'fallecio-un-familiar',
    nombre: 'Falleció un familiar y hay bienes por repartir',
    titulo: '¿Falleció un familiar y hay bienes por repartir?',
    metaTitle: 'Sucesión: qué hacer cuando fallece un familiar',
    descripcion: 'Qué es una sucesión, qué documentos reunir y cuándo se tramita en notaría o ante un juez. Abogados de familia en Bogotá, Neiva y toda Colombia.',
    intro: 'Los bienes y las deudas de una persona que fallece pasan a sus herederos por medio de un trámite llamado sucesión. Hasta que ese trámite termine, los bienes no se pueden vender ni repartir de forma definitiva.',
    pasos: [
      'Obtenga el registro civil de defunción.',
      'Averigüe si la persona dejó testamento.',
      'Reúna los registros civiles que prueban el parentesco de los herederos.',
      'Haga un inventario de bienes y de deudas: inmuebles, vehículos, cuentas, créditos.',
    ],
    evite: [
      'Repartir o vender bienes por acuerdos de palabra entre los herederos.',
      'Dejar de pagar impuestos y obligaciones de los bienes mientras se define la sucesión.',
      'Firmar poderes o documentos de venta sin entender su alcance.',
    ],
    areas: ['familia', 'civil'],
    grabado: 'arbol',
    preguntas: [
      { pregunta: '¿La sucesión siempre va ante un juez?', respuesta: 'No. Si todos los herederos están de acuerdo, puede tramitarse ante notaría por medio de abogado. Si hay desacuerdo, se tramita ante un juez.' },
      { pregunta: '¿Los herederos responden por las deudas?', respuesta: 'Las deudas de la persona fallecida hacen parte de la sucesión y se pagan con sus bienes. La ley prevé formas de aceptar la herencia que limitan la responsabilidad del heredero.' },
    ],
  },
  {
    slug: 'me-deben-dinero',
    nombre: 'Me deben dinero y no me pagan',
    titulo: '¿Le deben dinero y no le pagan?',
    metaTitle: '¿Le deben dinero y no le pagan? Cómo cobrar una deuda',
    descripcion: 'Cómo cobrar una deuda: qué documento la respalda, cuándo sirve el cobro directo y cuándo hay que acudir a un juez. Abogados en Bogotá, Neiva y toda Colombia.',
    intro: 'La forma de cobrar una deuda depende, sobre todo, del documento que la respalda. Un pagaré, una letra, una factura o un contrato firmado abren caminos distintos a los de un acuerdo de palabra.',
    pasos: [
      'Ubique el documento que prueba la deuda y revise su fecha de vencimiento.',
      'Reúna los soportes: transferencias, mensajes, correos y abonos recibidos.',
      'Haga un requerimiento de pago por escrito y guarde la constancia de envío.',
      'Consulte antes de que pase más tiempo: las obligaciones también se pierden por el paso del tiempo.',
    ],
    evite: [
      'Recibir abonos sin dejar constancia escrita.',
      'Entregar el documento original sin haber recibido el pago.',
      'Acudir a amenazas o a cobros por fuera de la ley.',
    ],
    areas: ['civil', 'comercial'],
    grabado: 'llave',
    preguntas: [
      { pregunta: '¿Qué pasa si no tengo nada firmado?', respuesta: 'La deuda se puede probar con otros medios, como transferencias, mensajes o testigos, pero el camino es más largo que con un título como un pagaré o una letra.' },
      { pregunta: '¿Se pueden embargar los bienes del deudor?', respuesta: 'En un proceso ejecutivo se pueden pedir medidas como el embargo, que decide el juez, para asegurar el pago.' },
    ],
  },
  {
    slug: 'sancion-o-dano-de-una-entidad-del-estado',
    nombre: 'Una entidad del Estado me sancionó o me causó un daño',
    titulo: '¿Una entidad del Estado lo sancionó o le causó un daño?',
    metaTitle: '¿Una entidad del Estado lo sancionó o le causó un daño?',
    descripcion: 'Qué hacer frente a una sanción, una decisión o un daño causado por una entidad pública: recursos, peticiones y demandas. Abogados administrativistas en Bogotá y Neiva.',
    intro: 'Las decisiones de las entidades públicas se pueden discutir, primero ante la misma entidad y después ante un juez. Los daños que causa el Estado también se pueden reclamar. En los dos casos el tiempo cuenta.',
    pasos: [
      'Anote la fecha en que le notificaron la decisión o en que ocurrió el daño.',
      'Lea qué recursos proceden contra la decisión y en qué término: suele decirlo el mismo documento.',
      'Reúna las pruebas: comunicaciones, contratos, fotografías, facturas, dictámenes.',
      'Consulte de inmediato: estas reclamaciones tienen plazos que no se pueden recuperar.',
    ],
    evite: [
      'Dejar vencer el término para presentar los recursos.',
      'Responder a la entidad sin conservar copia y constancia de radicación.',
      'Suponer que una queja verbal interrumpe los plazos.',
    ],
    areas: ['administrativo-y-contratacion-estatal'],
    grabado: 'tribunal',
    preguntas: [
      { pregunta: '¿Tengo que agotar los recursos antes de demandar?', respuesta: 'En muchos casos sí: cuando la ley exige un recurso obligatorio, hay que presentarlo antes de acudir al juez. Depende del tipo de decisión.' },
      { pregunta: '¿Puedo pedir información a la entidad?', respuesta: 'Sí, por medio de un derecho de petición. La entidad debe responder dentro del término legal.' },
    ],
  },
  {
    slug: 'custodia-alimentos-y-visitas',
    nombre: 'Custodia, alimentos y visitas',
    titulo: '¿Necesita definir la custodia, los alimentos o las visitas de sus hijos?',
    metaTitle: 'Custodia, alimentos y visitas: qué hacer primero',
    descripcion: 'Cómo se fijan o se modifican la custodia, la cuota de alimentos y las visitas de los hijos, qué documentos reunir y cuándo consultar a un abogado de familia.',
    intro: 'Cuando los padres no viven juntos hay tres cosas por definir: con quién viven los hijos, cómo se relacionan con el otro padre y cómo aporta cada uno a su sostenimiento. Pueden acordarse o, si no hay acuerdo, decidirlas una autoridad.',
    pasos: [
      'Reúna los registros civiles de los hijos y los soportes de sus gastos: educación, salud, vivienda, alimentación y recreación.',
      'Anote cómo ha funcionado hasta hoy el cuidado: quién los recoge, quién paga qué y cómo son las visitas.',
      'Intente primero un acuerdo y hágalo constar ante una autoridad, para que se pueda exigir.',
      'Si ya existe un acuerdo o una decisión y dejó de cumplirse, consulte cómo hacerlo cumplir o cómo modificarlo.',
    ],
    evite: [
      'Dejar el acuerdo solo de palabra.',
      'Suspender las visitas o el pago por decisión propia, como respuesta a un incumplimiento del otro.',
      'Hablar mal del otro padre delante de los hijos o usarlos como mensajeros.',
    ],
    areas: ['familia'],
    grabado: 'arbol',
    preguntas: [
      { pregunta: '¿La cuota de alimentos se puede cambiar?', respuesta: 'Sí. Puede revisarse cuando cambian los ingresos de quien paga o las necesidades de los hijos. El cambio debe acordarse o pedirse ante la autoridad, no hacerse por cuenta propia.' },
      { pregunta: '¿Qué pasa si el otro padre no paga la cuota?', respuesta: 'Existen mecanismos para cobrarla, incluido el embargo de ingresos, y el incumplimiento puede tener consecuencias legales. Para iniciarlos se necesita el acuerdo o la decisión que fijó la cuota.' },
      { pregunta: '¿La custodia puede ser compartida?', respuesta: 'Sí. Los padres pueden acordarla, o una autoridad puede decidirla, cuando es lo que más conviene a los hijos y las condiciones de ambos lo permiten.' },
    ],
  },
  {
    slug: 'problemas-con-un-arrendamiento',
    nombre: 'Problemas con un arrendamiento',
    titulo: '¿Tiene un problema con un contrato de arrendamiento?',
    metaTitle: 'Problemas con un arrendamiento: qué hacer',
    descripcion: 'Qué hacer si el arrendatario no paga o no entrega el inmueble, o si el arrendador incumple: documentos, requerimientos y cuándo acudir a un abogado civil.',
    intro: 'El arrendatario dejó de pagar, el contrato terminó y no entregan el inmueble, o el arrendador no hace las reparaciones que le corresponden. En todos los casos, lo que diga el contrato y lo que usted pueda probar definen el camino.',
    pasos: [
      'Tenga a la mano el contrato, el inventario de entrega y los soportes de pago.',
      'Deje constancia escrita del incumplimiento y de cada requerimiento que haga.',
      'Revise qué dice el contrato sobre los plazos de aviso para terminarlo.',
      'Consulte antes de tomar medidas: hay un proceso para pedir la restitución del inmueble y para cobrar lo que se debe.',
    ],
    evite: [
      'Cambiar las guardas, cortar los servicios o sacar las pertenencias de quien ocupa el inmueble.',
      'Recibir o entregar el inmueble sin un acta que describa su estado.',
      'Aceptar acuerdos de pago que no queden por escrito.',
    ],
    areas: ['civil'],
    grabado: 'llave',
    preguntas: [
      { pregunta: '¿Puedo sacar al arrendatario si no paga?', respuesta: 'No por su cuenta. La entrega del inmueble se pide ante un juez, en un proceso de restitución. Tomar medidas de hecho puede generarle responsabilidad a usted.' },
      { pregunta: '¿Sirve un contrato de arrendamiento verbal?', respuesta: 'El arrendamiento puede ser verbal, pero probar sus condiciones es mucho más difícil. Si hoy no tiene contrato escrito, reúna los pagos, los mensajes y cualquier otro soporte.' },
      { pregunta: '¿Quién paga las reparaciones?', respuesta: 'Depende del tipo de reparación y de lo que diga el contrato. En general, las necesarias para que el inmueble sirva corresponden al arrendador y las del uso diario al arrendatario.' },
    ],
  },
  {
    slug: 'me-negaron-la-pension',
    nombre: 'Me negaron la pensión',
    titulo: '¿Le negaron la pensión o no aparecen sus semanas cotizadas?',
    metaTitle: '¿Le negaron la pensión? Qué revisar y qué hacer',
    descripcion: 'Qué hacer si le negaron la pensión, si faltan semanas en su historia laboral o si no está de acuerdo con el valor reconocido. Abogados laborales en Bogotá y Neiva.',
    intro: 'Muchas pensiones se niegan o se reconocen por menos de lo debido por errores en la historia laboral: semanas que no aparecen, empleadores que no pagaron los aportes o datos mal registrados. Casi siempre se puede corregir, pero hay que demostrarlo.',
    pasos: [
      'Pida su historia laboral actualizada y compárela con los lugares y las fechas en que trabajó.',
      'Reúna las pruebas de los periodos que faltan: contratos, certificaciones, comprobantes de pago y afiliaciones.',
      'Guarde la respuesta en la que le niegan la pensión o le reconocen un valor, con su fecha de notificación.',
      'Consulte pronto: contra esa decisión proceden recursos y, después, una demanda.',
    ],
    evite: [
      'Dejar pasar la notificación sin presentar los recursos.',
      'Firmar un formulario de traslado o de devolución de aportes sin entender sus efectos.',
      'Esperar a cumplir la edad para revisar por primera vez la historia laboral.',
    ],
    areas: ['laboral-y-seguridad-social'],
    grabado: 'libros',
    preguntas: [
      { pregunta: '¿Qué pasa si un empleador no pagó mis aportes?', respuesta: 'La falta de pago del empleador no debería perjudicar al trabajador. Con las pruebas de la relación laboral se puede pedir que esos periodos se tengan en cuenta.' },
      { pregunta: '¿Puedo reclamar si ya me pensionaron por un valor menor?', respuesta: 'Sí. La liquidación de la pensión se puede revisar cuando no se tuvieron en cuenta todos los periodos o los salarios correctos.' },
      { pregunta: '¿Atienden pensiones de invalidez y de sobrevivientes?', respuesta: 'Sí. También acompañamos la calificación de la pérdida de capacidad laboral y los reclamos de los familiares de un afiliado o pensionado fallecido.' },
    ],
  },
  {
    slug: 'voy-a-crear-una-empresa',
    nombre: 'Voy a crear una empresa',
    titulo: '¿Va a crear una empresa o a recibir un socio?',
    metaTitle: '¿Va a crear una empresa o a recibir un socio?',
    descripcion: 'Qué conviene acordar antes de constituir una sociedad o de recibir un socio: aportes, administración, utilidades y salidas. Abogados comerciales en Bogotá y Neiva.',
    intro: 'Constituir una sociedad es un trámite sencillo. Lo que requiere cuidado es lo que se pacta: quién decide, cómo se reparte y qué pasa cuando alguien quiere salir. Esas reglas se escriben mejor antes de que exista un desacuerdo.',
    pasos: [
      'Defina con sus socios qué aporta cada uno y qué porcentaje recibe.',
      'Acuerde quién administra y qué decisiones exigen el voto de todos.',
      'Deje por escrito cómo entra y cómo sale un socio, y cómo se valora su parte.',
      'Revise con un abogado los estatutos y el acuerdo de accionistas antes de registrar la sociedad.',
    ],
    evite: [
      'Usar unos estatutos de plantilla sin leerlos.',
      'Repartir la empresa por partes iguales sin prever cómo se desempata.',
      'Mezclar las cuentas personales con las de la empresa.',
    ],
    areas: ['comercial'],
    grabado: 'contrato',
    preguntas: [
      { pregunta: '¿Qué tipo de sociedad conviene?', respuesta: 'Depende del negocio y de los socios. La sociedad por acciones simplificada es la más usada por su flexibilidad, pero conviene revisar el caso antes de decidir.' },
      { pregunta: '¿Puedo crear una sociedad yo solo?', respuesta: 'Sí. La sociedad por acciones simplificada puede constituirse con una sola persona.' },
      { pregunta: '¿Qué es un acuerdo de accionistas?', respuesta: 'Es un contrato entre los socios que complementa los estatutos. Regula, por ejemplo, cómo votan, cómo se vende una participación y qué pasa si hay un bloqueo.' },
    ],
  },
  {
    slug: 'fui-victima-de-un-delito',
    nombre: 'Fui víctima de un delito',
    titulo: '¿Fue víctima de un delito y no sabe cómo denunciar?',
    metaTitle: '¿Fue víctima de un delito? Cómo denunciar',
    descripcion: 'Qué hacer si fue víctima de un delito: cómo conservar las pruebas, dónde denunciar y cómo participar en el proceso con un abogado que lo represente.',
    intro: 'Denunciar es el primer paso, pero no el único. La víctima tiene derecho a participar en el proceso, a ser informada y a reclamar la reparación del daño. Lo que se haga en los primeros días con las pruebas pesa en todo lo que sigue.',
    pasos: [
      'Conserve las pruebas tal como están: mensajes, correos, documentos, fotos, videos y registros de llamadas.',
      'Escriba lo ocurrido con fechas, lugares y nombres mientras lo recuerda con claridad.',
      'Presente la denuncia y guarde la constancia con su número.',
      'Consulte con un abogado para saber si su caso exige querella y cómo hacer seguimiento a la investigación.',
    ],
    evite: [
      'Borrar conversaciones o publicaciones, aunque le resulten incómodas.',
      'Negociar por su cuenta con quien le causó el daño.',
      'Dar por perdida la denuncia porque no recibe noticias: se le puede hacer seguimiento.',
    ],
    areas: ['penal'],
    grabado: 'mazo',
    preguntas: [
      { pregunta: '¿Dónde se presenta una denuncia?', respuesta: 'Ante la Fiscalía o la Policía, de forma presencial o por los canales virtuales que tienen dispuestos. Lo importante es conservar la constancia.' },
      { pregunta: '¿La víctima puede tener abogado?', respuesta: 'Sí. Un abogado puede representarla en el proceso, pedir pruebas, intervenir en las audiencias y reclamar la reparación.' },
      { pregunta: '¿Puedo recuperar lo que perdí?', respuesta: 'La víctima puede pedir la reparación del daño dentro del proceso penal o por la vía civil. Qué camino conviene depende del caso y de quién deba responder.' },
    ],
  },
  {
    slug: 'voy-a-comprar-o-vender-un-inmueble',
    nombre: 'Voy a comprar o vender un inmueble',
    titulo: '¿Va a comprar o vender un inmueble?',
    metaTitle: '¿Va a comprar o vender un inmueble? Qué revisar',
    descripcion: 'Qué revisar antes de firmar una promesa de compraventa: títulos, certificado de tradición, deudas del inmueble y cláusulas. Abogados civiles en Bogotá y Neiva.',
    intro: 'En una compraventa de inmueble, los problemas casi nunca aparecen el día de la firma. Aparecen después, cuando ya se entregó dinero. Revisar los títulos y la promesa antes de firmar es la parte más barata del negocio.',
    pasos: [
      'Pida un certificado de tradición y libertad reciente y verifique quién es el dueño y qué limitaciones tiene el inmueble.',
      'Confirme que el inmueble esté al día en impuestos, administración y servicios.',
      'Lea con cuidado la promesa: precio, forma de pago, fecha y notaría de la escritura, arras y qué pasa si alguien incumple.',
      'Haga revisar los documentos por un abogado antes de entregar cualquier suma.',
    ],
    evite: [
      'Entregar dinero sin promesa firmada.',
      'Firmar la promesa sin haber estudiado los títulos.',
      'Confiar en que un embargo o una hipoteca se resolverá después.',
    ],
    areas: ['civil'],
    grabado: 'llave',
    preguntas: [
      { pregunta: '¿Qué es el certificado de tradición y libertad?', respuesta: 'Es el documento que muestra la historia jurídica del inmueble: quiénes han sido sus dueños y si tiene hipotecas, embargos u otras limitaciones.' },
      { pregunta: '¿La promesa de compraventa me hace dueño?', respuesta: 'No. La promesa obliga a las partes a firmar después la escritura. La propiedad se transfiere con la escritura pública y su registro.' },
      { pregunta: '¿Qué son las arras?', respuesta: 'Es una suma que se entrega al firmar la promesa. Sus efectos, si el negocio no se cierra, dependen de cómo se hayan pactado, y por eso conviene revisarlas.' },
    ],
  },
  {
    slug: 'licitacion-o-contrato-con-el-estado',
    nombre: 'Licitación o contrato con el Estado',
    titulo: '¿Va a participar en una licitación o tiene un contrato con el Estado?',
    metaTitle: 'Licitaciones y contratos con el Estado: qué cuidar',
    descripcion: 'Qué revisar antes de presentarse a una licitación y qué hacer ante un incumplimiento, una multa o la liquidación de un contrato estatal. Bogotá, Neiva y Colombia.',
    intro: 'Contratar con el Estado tiene reglas estrictas y plazos cortos. Un requisito mal acreditado deja por fuera una buena oferta, y un hecho no documentado durante la ejecución se convierte en un costo que nadie reconoce.',
    pasos: [
      'Lea el pliego completo y formule por escrito, dentro del plazo, las observaciones que tenga.',
      'Verifique con tiempo que cumple los requisitos habilitantes y que sus documentos están vigentes.',
      'Durante la ejecución, deje constancia de cada hecho que afecte el plazo o el costo.',
      'Ante un requerimiento por incumplimiento, responda dentro del término y con pruebas.',
    ],
    evite: [
      'Ofertar sin haber hecho las cuentas con todas las obligaciones del contrato.',
      'Aceptar de palabra cambios en el alcance.',
      'Firmar el acta de liquidación sin dejar por escrito las salvedades.',
    ],
    areas: ['administrativo-y-contratacion-estatal'],
    grabado: 'tribunal',
    preguntas: [
      { pregunta: '¿Puedo reclamar si evaluaron mal mi oferta?', respuesta: 'Sí. El informe de evaluación se puede controvertir dentro del plazo que fija el proceso, y la adjudicación puede demandarse en ciertos casos.' },
      { pregunta: '¿Qué hago si la entidad me va a multar?', respuesta: 'La entidad debe adelantar un procedimiento en el que usted puede presentar descargos y pruebas. Lo que se diga allí es determinante, así que conviene prepararlo.' },
      { pregunta: '¿Qué pasa si la entidad no me paga?', respuesta: 'Puede reclamarse ante la entidad y, si no hay acuerdo, ante un juez o un tribunal de arbitramento, según lo pactado en el contrato.' },
    ],
  },
  {
    slug: 'sufri-un-accidente-o-un-dano',
    nombre: 'Sufrí un accidente o un daño',
    titulo: '¿Sufrió un accidente o un daño y quiere reclamar?',
    metaTitle: '¿Sufrió un accidente o un daño? Cómo reclamar',
    descripcion: 'Qué hacer para reclamar por un accidente o un daño: pruebas que conviene reunir, a quién reclamar y cuándo consultar a un abogado. Bogotá, Neiva y toda Colombia.',
    intro: 'Quien causa un daño debe repararlo. Para reclamar hay que demostrar tres cosas: el daño, la conducta de quien lo causó y la relación entre ambos. Las pruebas de los primeros días son las más valiosas.',
    pasos: [
      'Reúna las pruebas del hecho: fotos, videos, informes de las autoridades y datos de testigos.',
      'Guarde los soportes del daño: historias clínicas, incapacidades, facturas y cotizaciones.',
      'Identifique quién debe responder y si hay un seguro que cubra el hecho.',
      'Consulte antes de firmar cualquier acuerdo o de recibir un pago.',
    ],
    evite: [
      'Firmar un documento de transacción o un paz y salvo sin asesoría.',
      'Reparar o desechar lo dañado antes de dejar constancia de su estado.',
      'Dejar pasar el tiempo: estas reclamaciones tienen un término.',
    ],
    areas: ['civil'],
    grabado: 'balanza',
    preguntas: [
      { pregunta: '¿Qué puedo reclamar?', respuesta: 'Los gastos y pérdidas económicas que el hecho le causó y, según el caso, la afectación personal que sufrió. El monto depende de lo que se pueda probar.' },
      { pregunta: '¿Tengo que demandar para que me paguen?', respuesta: 'No siempre. Muchas reclamaciones se resuelven con una solicitud bien soportada ante el responsable o su aseguradora, o en una conciliación.' },
      { pregunta: '¿Y si el daño lo causó una entidad del Estado?', respuesta: 'El camino es distinto y lo atiende el área de derecho administrativo. Tiene sus propios requisitos y su propio término.' },
    ],
  },
];

export const findSituacion = (slug: string | undefined): Situacion | undefined => SITUACIONES.find((s) => s.slug === slug);
export const situacionesDe = (areaSlug: string): Situacion[] => SITUACIONES.filter((s) => s.areas.includes(areaSlug));
